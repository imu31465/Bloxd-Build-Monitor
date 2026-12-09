export const id = 280;
export const ids = [280];
export const modules = {
  39932: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      d: () => bt
    });
    var Lt = ht(5683);
    let Rt = null,
      At = null;

    function bt() {
      return At ??= ht.e(276).then((() => ht(39743))).then((tt => {
        let {
          ITEM_SPRITES: pt,
          ITEM_SPRITES_WITHOUT_FILE: ht,
          ITEM_FILES_WITHOUT_SPRITE: At
        } = tt;
        Rt = function(tt, pt, ht) {
          const Rt = new Set,
            At = (0, Lt.p)(pt);
          let bt = 0;
          for (const [Lt, Ut] of tt.entries()) Lt === At[bt] ? bt++ : Rt.add(Ut);
          if ("" !== ht)
            for (const Ut of ht.split(Lt.m)) Rt.add(Ut);
          return Rt
        }(pt.split(Lt.m), ht, At)
      }), (tt => {
        throw At = null, tt
      })), At
    }

    function Ut(tt) {
      var pt, ht;
      return null !== (pt = null === (ht = Rt) || void 0 === ht ? void 0 : ht.has(tt)) && void 0 !== pt && pt
    }
  },
  39804: (tt, pt, ht) => {
    function Lt(tt, pt, ht) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(tt, pt).getContext("2d", ht);
      const Lt = document.createElement("canvas");
      return Lt.width = tt, Lt.height = pt, Lt.getContext("2d", ht)
    }

    function Rt(tt, pt) {
      return tt.getContext("2d", pt)
    }
    ht.d(pt, {
      b: () => Rt,
      d: () => Lt
    })
  },
  39826: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Yt,
      d: () => jt,
      g: () => lt,
      j: () => Xt
    });
    var Lt = ht(39833),
      Rt = ht(9298),
      At = ht(9393),
      bt = ht(39840),
      Ut = ht(39849),
      Gt = ht(39856),
      et = ht(9748),
      kt = ht(9876),
      mt = ht(39862),
      Tt = ht(10083),
      Ot = ht(9141),
      rt = ht(10367),
      ft = ht(39865),
      Kt = ht(39870),
      it = ht(10396),
      qt = ht(39875),
      ot = ht(39883),
      It = ht(432);
    const Qt = {
        redTeam: At.g,
        blueTeam: Kt.c,
        greenTeam: ot.f,
        yellowTeam: it.i,
        cyanTeam: Gt.d,
        whiteTeam: Ot.faPlus,
        pinkTeam: kt.e,
        grayTeam: mt.f,
        blackTeam: ft.f,
        orangeTeam: qt.g,
        lilacTeam: bt.h,
        purpleTeam: Tt.h,
        magentaTeam: Ut.f,
        brownTeam: Lt.h,
        limeTeam: Rt.faBolt,
        lightGrayTeam: et.c,
        lightBlueTeam: rt.i
      },
      Yt = Object.fromEntries(Object.values(Qt).map((tt => [Bt(tt), tt])));

    function Bt(tt) {
      return `team-${tt.iconName}`
    }
    const Dt = new Map;
    for (const [st, dt] of Object.entries(Qt)) {
      const tt = Bt(dt),
        pt = It.I[st];
      pt && Dt.set(pt.toLowerCase(), {
        icon: tt,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let Mt = !1;
    const Ct = new Set;

    function jt(tt) {
      if (tt !== Mt) {
        Mt = tt;
        for (const tt of Ct) tt()
      }
    }

    function lt(tt) {
      var pt;
      return "string" === typeof tt && Mt && null !== (pt = Dt.get(tt.toLowerCase())) && void 0 !== pt ? pt : null
    }

    function Xt(tt) {
      return Ct.add(tt), () => {
        Ct.delete(tt)
      }
    }
  },
  39821: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt,
      d: () => bt
    });
    var Lt = ht(10481);

    function Rt(tt) {
      const [pt, ht, , , Lt] = tt.icon;
      return {
        width: pt,
        height: ht,
        path: "string" === typeof Lt ? Lt : Lt.join(" ")
      }
    }
    const At = new Map([
      ["trophy", Rt(Lt.e)]
    ]);

    function bt(tt) {
      var pt;
      return null !== (pt = At.get(tt)) && void 0 !== pt ? pt : null
    }
  },
  39905: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => kt,
      g: () => Gt,
      j: () => Ut,
      l: () => et
    });
    var Lt = ht(2403);
    let Rt = null,
      At = 0;
    const bt = new Set;

    function Ut() {
      return Rt
    }

    function Gt() {
      return At
    }

    function et(tt) {
      Rt = tt, At++, (0, Lt.b)();
      for (const pt of bt) pt()
    }

    function kt(tt) {
      bt.add(tt)
    }
  },
  39926: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      g: () => Ut
    });
    var Lt = ht(39932);
    let Rt = null,
      At = null;

    function bt() {
      return Rt ??= ht.e(83).then((() => ht(46e3))).catch((tt => {
        throw Rt = null, tt
      })), Rt
    }

    function Ut() {
      return At ??= Promise.all([bt(), (0, Lt.d)()]).then((tt => {
        let [pt] = tt;
        return pt
      }), (tt => {
        throw At = null, tt
      })), At
    }
  },
  39824: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Qt
    });
    var Lt = ht(6370),
      Rt = ht(1479),
      At = ht(702),
      bt = ht(2454),
      Ut = ht(39826),
      Gt = ht(39814);
    const et = 10,
      kt = 3,
      mt = 3,
      Tt = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      Ot = 64,
      rt = 69;

    function ft(tt) {
      return "object" !== typeof tt || null === tt || Array.isArray(tt) ? void 0 : tt
    }
    const Kt = new Set(Lt.c);

    function it(tt, pt) {
      return "string" === typeof tt ? (0, Gt.o)(tt, pt) : pt
    }

    function qt(tt) {
      return it(tt.width, kt)
    }

    function ot(tt, pt) {
      var ht;
      const Lt = null !== (ht = tt.applyTo) && void 0 !== ht ? ht : "both";
      return "both" === Lt || Lt === pt
    }

    function It(tt) {
      const pt = qt(tt);
      return "glow" === tt.style ? pt * mt : Math.ceil(pt / 2) + 1
    }

    function Qt(tt, pt, ht) {
      var Lt, kt;
      const Qt = null !== (Lt = ft(tt.info)) && void 0 !== Lt ? Lt : {},
        Yt = "string" === typeof tt.name ? tt.name : "",
        Bt = Qt.subtitle;
      if (Array.isArray(Qt.content) && 0 === Qt.content.length && !(Array.isArray(Bt) && Bt.length > 0)) return null;
      const Dt = "number" === typeof tt.hideNameSeed ? tt.hideNameSeed : null,
        Mt = "" === Yt || !0 === tt.mesh ? Yt : (0, Rt.b)(Yt, !ht.canSeeRealPlayerNames, Dt);
      if (!Mt && !Qt.content) return null;
      const Ct = "string" === typeof tt.colour ? tt.colour : "default",
        jt = Object.hasOwn(At.v, Ct) ? At.v[Ct] : void 0,
        lt = Qt.content ? (0, Gt.h)(Qt.content, Gt.b.DEFAULT_FONT_SIZE, ht, jt) : [{
          kind: "text",
          text: Mt,
          size: Gt.b.DEFAULT_FONT_SIZE,
          colour: jt
        }],
        Xt = [],
        st = "boolean" === typeof tt.player ? tt.player : Array.isArray(tt.ranks),
        dt = st ? (0, Ut.g)(Qt.backgroundColor) : null;
      dt && Xt.push({
        kind: "rank",
        rank: dt
      });
      for (const Rt of Array.isArray(tt.ranks) ? tt.ranks : []) {
        const tt = (0, Gt.q)(Rt);
        null !== tt && void 0 !== tt && tt.nameTag && tt.visible && Xt.push({
          kind: "rank",
          rank: tt
        })
      }
      Xt.push(...lt);
      const Wt = st && "" !== Yt ? ht.socialBadge(Yt) : null;
      null !== Wt && Xt.push({
        kind: "rank",
        rank: bt.j[Wt]
      }), "number" === typeof tt.ub && Xt.push({
        kind: "text",
        text: ` ${tt.ub}m`,
        size: Gt.b.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const ut = Bt ? (0, Gt.h)(Bt, Gt.b.DEFAULT_SUBTITLE_FONT_SIZE, ht) : null,
        Pt = "string" === typeof Qt.backgroundColor ? Qt.backgroundColor : "#22283b",
        gt = "string" === typeof Qt.subtitleBackgroundColor ? Qt.subtitleBackgroundColor : "#1a1e2d",
        Ft = ft(Qt.healthbar),
        nt = ft(Qt.border),
        vt = Array.isArray(tt.effects) ? tt.effects.filter((tt => "string" === typeof tt && Kt.has(tt))) : [],
        Zt = "number" === typeof tt.health ? Math.max(0, Math.min(1, tt.health)) : null,
        yt = (0, Gt.f)(Xt, pt, ht),
        Nt = (0, Gt.f)(null !== ut && void 0 !== ut ? ut : [], pt, ht),
        wt = {
          width: Gt.b.EFFECT_ICON_SIZE * vt.length,
          height: vt.length > 0 ? Gt.b.EFFECT_ICON_SIZE : 0
        },
        xt = nt && ot(nt, "nametag") ? It(nt) : 0,
        Ht = it(null === Ft || void 0 === Ft ? void 0 : Ft.height, et),
        Vt = nt && ot(nt, "healthbar") ? It(nt) : 0,
        ct = "never" === (null !== (kt = null === Ft || void 0 === Ft ? void 0 : Ft.display) && void 0 !== kt ? kt : "onDamage") ? 0 : Ht + Vt,
        zt = Math.max(wt.height, xt),
        Et = Math.max(Gt.b.VERTICAL_PADDING, ct, xt);
      let St = Math.max(yt.width, Nt.width, wt.width);
      if (nt) {
        const tt = It(nt) + Gt.b.HORIZONTAL_PADDING / 2;
        St = Math.max(St, Math.max(yt.width, Nt.width) + Gt.b.HORIZONTAL_PADDING + 2 * tt)
      }
      const Jt = yt.height + Nt.height + zt + Et,
        tp = yt.width + Gt.b.HORIZONTAL_PADDING,
        pp = Nt.width + Gt.b.HORIZONTAL_PADDING,
        hp = Math.max(tp, pp),
        Lp = (St - hp) / 2,
        Rp = Math.max(wt.height, xt);
      return {
        width: St,
        height: Jt,
        draw: tt => {
          const pt = [];
          if (tt.fillStyle = Pt, tt.fillRect(Lp, Rp, hp, yt.height), (0, Gt.n)(Xt, (St - tp) / 2 + Gt.b.HORIZONTAL_PADDING / 2, Rp, yt.height, tt, ht, pt), ut) {
            const Lt = Rp + yt.height;
            tt.fillStyle = gt, tt.fillRect(Lp, Lt, hp, Nt.height), (0, Gt.n)(ut, (St - pp) / 2 + Gt.b.HORIZONTAL_PADDING / 2, Lt, Nt.height, tt, ht, pt)
          }
          let Lt = null;
          if (null !== Zt) {
            const pt = Jt - Ht - Vt;
            null !== Ft && void 0 !== Ft && Ft.backgroundColour && (tt.fillStyle = Ft.backgroundColour, tt.fillRect(Lp, pt, hp, Ht)), tt.fillStyle = function(tt, pt) {
              const ht = null === tt || void 0 === tt ? void 0 : tt.foregroundColour;
              if ("string" === typeof ht) return ht;
              const Lt = [...Array.isArray(ht) && ht.length > 0 ? ht : Tt].sort(((tt, pt) => tt.healthFraction - pt.healthFraction)),
                Rt = Lt.find((tt => pt <= tt.healthFraction));
              return (null !== Rt && void 0 !== Rt ? Rt : Lt[Lt.length - 1]).colour
            }(Ft, Zt), tt.fillRect(Lp, pt, Math.round(hp * Zt), Ht), Lt = {
              x: Lp,
              y: pt,
              width: hp,
              height: Ht
            }
          }
          if (nt) {
            const pt = [];
            ot(nt, "nametag") && pt.push({
              x: Lp,
              y: Rp,
              width: hp,
              height: yt.height + (ut ? Nt.height : 0)
            }), Lt && ot(nt, "healthbar") && pt.push(Lt), pt.length > 0 && function(tt, pt, ht) {
              const Lt = qt(pt),
                Rt = Lt / 2,
                At = tt => tt.width > 0 && tt.height > 0,
                bt = ht.map((tt => ({
                  x: tt.x + Rt,
                  y: tt.y + Rt,
                  width: tt.width - Lt,
                  height: tt.height - Lt
                }))).filter(At);
              if (0 === bt.length) return;
              const Ut = pt => {
                const ht = pt.filter(At);
                if (0 !== ht.length) {
                  tt.beginPath();
                  for (const pt of ht) tt.rect(pt.x, pt.y, pt.width, pt.height);
                  tt.stroke()
                }
              };
              if (tt.save(), tt.strokeStyle = pt.colour, tt.lineWidth = Lt, tt.lineJoin = "round", "glow" === pt.style) tt.shadowColor = pt.colour, tt.shadowBlur = Lt * mt, Ut(bt), Ut(bt);
              else if ("double" === pt.style) {
                Ut(bt);
                const tt = Lt + 2;
                Ut(bt.map((pt => ({
                  x: pt.x + tt,
                  y: pt.y + tt,
                  width: pt.width - 2 * tt,
                  height: pt.height - 2 * tt
                }))))
              } else Ut(bt);
              tt.restore()
            }(tt, nt, pt)
          }(0, Gt.k)(pt, tt);
          for (let Rt = 0; Rt < vt.length; Rt++) {
            const pt = ht.effectImage(vt[Rt]);
            pt && (tt.imageSmoothingEnabled = !1, tt.drawImage(pt, 5 + rt * Rt, 5, Ot, Ot))
          }
        }
      }
    }
  },
  39814: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      f: () => It,
      h: () => ft,
      k: () => Bt,
      l: () => Yt,
      n: () => Qt,
      o: () => mt,
      q: () => Ot
    });
    var Lt = ht(702),
      Rt = ht(424),
      At = ht(2525),
      bt = ht(39821);
    const Ut = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      Gt = 41;

    function et(tt) {
      return `bolder ${tt}px 'Jetbrains Mono'`
    }

    function kt(tt) {
      return "object" === typeof tt && null !== tt
    }

    function mt(tt, pt) {
      const ht = "number" === typeof tt ? tt : "string" === typeof tt ? Number(tt.replace("px", "")) : NaN;
      return Number.isFinite(ht) && ht > 0 ? ht : pt
    }

    function Tt(tt) {
      return kt(tt) ? tt : void 0
    }

    function Ot(tt) {
      const pt = "number" === typeof tt ? Lt.z[tt] : tt;
      return "string" === typeof pt && Object.hasOwn(Lt.j, pt) ? Lt.j[pt] : void 0
    }

    function rt(tt, pt) {
      return "string" === typeof tt ? tt : kt(tt) ? "string" === typeof tt.translationKey ? pt.translate(tt.translationKey, tt.params).map((tt => "string" === typeof tt ? tt : tt.icon)).join("") : "string" === typeof tt.entityName ? pt.shownPlayerName(tt.entityName) : "" : void 0 === tt || null === tt ? "" : String(tt)
    }

    function ft(tt, pt, ht, Lt) {
      if (!Array.isArray(tt)) return [];
      const At = [];
      for (const et of tt) {
        var bt, Gt;
        if (kt(et) && "chatTag" in et) {
          At.push({
            kind: "rank",
            rank: et
          });
          continue
        }
        if (kt(et) && "icon" in et && !("mainRGB" in et)) {
          const tt = Tt(et.style);
          At.push({
            kind: "icon",
            icon: String(et.icon),
            size: mt(null === tt || void 0 === tt ? void 0 : tt.fontSize, Ut.DEFAULT_FONT_SIZE),
            colour: (0, Rt.fc)(tt)
          });
          continue
        }
        if (kt(et) && (0, Rt.Cb)(et)) {
          At.push({
            kind: "text",
            text: "",
            size: pt,
            colour: Lt
          });
          continue
        }
        let tt, Ot;
        kt(et) && (0, Rt.Bb)(et) ? (tt = ht.keyBindingText(String(et.action)), Ot = Tt(et.style)) : kt(et) && "str" in et ? (tt = et.str, Ot = Tt(et.style)) : tt = et;
        const ft = mt(null === (bt = Ot) || void 0 === bt ? void 0 : bt.fontSize, pt),
          Kt = null !== (Gt = (0, Rt.fc)(Ot)) && void 0 !== Gt ? Gt : Lt;
        if (kt(tt) && "string" === typeof tt.translationKey) {
          const pt = ht.translate(tt.translationKey, tt.params);
          if (pt.some((tt => "string" !== typeof tt))) {
            for (const tt of pt) At.push("string" === typeof tt ? {
              kind: "text",
              text: tt,
              size: ft,
              colour: Kt
            } : {
              kind: "icon",
              icon: tt.icon,
              size: ft
            });
            continue
          }
        }
        At.push({
          kind: "text",
          text: rt(tt, ht),
          size: ft,
          colour: Kt
        })
      }
      return At
    }

    function Kt(tt) {
      return void 0 !== tt && "rank" !== tt.kind
    }

    function it(tt, pt) {
      const ht = Kt(tt),
        Lt = Kt(pt);
      return void 0 === tt && !Lt || !ht && void 0 === pt ? 0 : ht !== Lt ? .5 * Ut.HORIZONTAL_PADDING : 0
    }

    function qt(tt) {
      return "rank" === tt.kind ? Ut.DEFAULT_FONT_SIZE : tt.size
    }

    function ot(tt, pt, ht) {
      return "icon" === tt.kind ? tt.size : "rank" === tt.kind ? tt.rank.icon === Lt.m ? At.c + Ut.HORIZONTAL_PADDING : function(tt, pt) {
        const ht = pt.rankIcon(tt.rank.icon);
        return ht ? Gt * (ht.width / ht.height) : Gt
      }(tt, ht) + Ut.HORIZONTAL_PADDING : (ht.glyphsShown(tt.text), pt.font = et(tt.size), pt.measureText(tt.text).width)
    }

    function It(tt, pt, ht) {
      if (0 === tt.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let Lt = 0;
      for (const bt of tt) Lt = Math.max(Lt, qt(bt));
      const Rt = [];
      let At = it(void 0, tt[0]);
      for (let bt = 0; bt < tt.length; bt++) {
        const Lt = At;
        At += ot(tt[bt], pt, ht), At += it(tt[bt], tt[bt + 1]), Rt.push({
          x: Lt,
          width: At - Lt
        })
      }
      return {
        width: At,
        height: Lt + Ut.VERTICAL_PADDING,
        sizes: Rt
      }
    }

    function Qt(tt, pt, ht, Lt, Rt, At, bt) {
      pt += it(void 0, tt[0]);
      for (let Ut = 0; Ut < tt.length; Ut++) {
        const Gt = Yt(tt[Ut], pt, ht, Lt, Rt, At, bt);
        pt += 0 === Gt ? 0 : Gt + it(tt[Ut], tt[Ut + 1])
      }
    }

    function Yt(tt, pt, ht, Rt, kt, mt, Tt, Ot) {
      var rt;
      if ("icon" === tt.kind) {
        const Lt = (0, bt.d)(tt.icon);
        var ft;
        if (Lt) return function(tt, pt, ht, Lt, Rt, At) {
          const bt = Lt / Math.max(tt.width, tt.height);
          Dt(At, new Path2D(tt.path), pt + (Lt - tt.width * bt) / 2, ht + (Lt - tt.height * bt) / 2, bt, Rt, "black")
        }(Lt, pt, ht + Ut.VERTICAL_PADDING / 2, tt.size, null !== (ft = tt.colour) && void 0 !== ft ? ft : "white", kt), tt.size;
        const Rt = mt.iconImage(tt.icon);
        return Rt && Tt.push({
          image: Rt,
          x: pt,
          y: ht + Ut.VERTICAL_PADDING / 2,
          size: tt.size
        }), tt.size
      }
      if ("rank" === tt.kind) {
        const bt = null !== Ot && void 0 !== Ot ? Ot : ot(tt, kt, mt);
        return function(tt, pt, ht, Rt, bt, Ut, et) {
          var kt, mt;
          const {
            rank: Tt
          } = tt;
          if (Tt.icon === Lt.m) return void(0, At.h)(Ut, pt, ht, Rt, bt, ((tt, pt, ht, Lt, Rt, At) => {
            Dt(Ut, tt, pt, ht, Lt, Rt, At)
          }));
          Ut.fillStyle = Tt.mainRGB, Ut.fillRect(pt, ht, Rt, bt);
          const Ot = et.rankIcon(Tt.icon);
          if (!Ot) return;
          const rt = Gt / Ot.height,
            ft = pt + (Rt - Ot.width * rt) / 2,
            Kt = ht + (bt - Gt) / 2;
          Dt(Ut, new Path2D(Ot.path), ft, Kt, rt, (null === (kt = Tt.nameTag) || void 0 === kt ? void 0 : kt.iconRGB) || "white", (null === (mt = Tt.nameTag) || void 0 === mt ? void 0 : mt.iconShadowRGB) || "black")
        }(tt, pt, ht, bt, Rt, kt, mt), bt
      }
      if (0 === tt.text.length) return 0;
      const Kt = et(tt.size);
      kt.font = Kt;
      const it = null !== Ot && void 0 !== Ot ? Ot : kt.measureText(tt.text).width;
      return function(tt, pt, ht, Lt, Rt, At) {
        const bt = Ut.TEXT_SHADOW_WIDTH;
        At.font = Lt, At.fillStyle = "black";
        for (const Ut of [-1, 1])
          for (const Lt of [-1, 1]) At.fillText(tt, pt + bt * Ut, ht + bt * Lt);
        At.fillStyle = Rt, At.fillText(tt, pt, ht)
      }(tt.text, pt, ht + Rt - Ut.VERTICAL_PADDING + 5, Kt, null !== (rt = tt.colour) && void 0 !== rt ? rt : "white", kt), it
    }

    function Bt(tt, pt) {
      for (const {
          image: ht,
          x: Lt,
          y: Rt,
          size: At
        }
        of tt) pt.imageSmoothingEnabled = !1, pt.drawImage(ht, Lt, Rt, At, At)
    }

    function Dt(tt, pt, ht, Lt, Rt, At, bt) {
      const Gt = Ut.TEXT_SHADOW_WIDTH;
      for (const Ut of [-1, 1])
        for (const At of [-1, 1]) Mt(tt, pt, ht + Gt * Ut, Lt + Gt * At, Rt, bt);
      Mt(tt, pt, ht, Lt, Rt, At)
    }

    function Mt(tt, pt, ht, Lt, Rt, At) {
      tt.save(), tt.translate(ht, Lt), tt.scale(Rt, Rt), tt.fillStyle = At, tt.fill(pt), tt.restore()
    }
  },
  39902: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => hp,
      d: () => Gp,
      h: () => Et,
      i: () => Jt,
      k: () => tp,
      l: () => pp,
      o: () => mp,
      p: () => St,
      r: () => ct
    });
    var Lt = ht(6370),
      Rt = ht(6395),
      At = ht(37457),
      bt = ht(5678),
      Ut = ht(5675),
      Gt = ht(1699),
      et = ht(39804),
      kt = ht(97),
      mt = ht(1472),
      Tt = ht(39826),
      Ot = ht(39905),
      rt = ht(432),
      ft = ht(39913);
    const Kt = "Jetbrains Mono",
      it = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      qt = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function ot(tt) {
      return tt.split(",").map((tt => {
        const [pt, ht = pt] = tt.slice(2).split("-");
        return [parseInt(pt, 16), parseInt(ht, 16)]
      }))
    }
    const It = {
        latin: ot(it),
        rest: ot(qt)
      },
      Qt = new RegExp(`[${It.rest.map((tt=>{let[pt,ht]=tt;return`\\u{${pt.toString(16)}}-\\u{${ht.toString(16)}}`})).join("")}]`, "u");

    function Yt(tt) {
      return pt => {
        console.warn(`[bloxd-wasm-client] the text font's ${tt} file did not load`, pt)
      }
    }
    const Bt = ["latin", "rest"];
    const Dt = new Set,
      Mt = new Set;
    let Ct = !1;
    var jt = ht(39926),
      lt = ht(10762),
      Xt = ht(10171),
      st = ht(10377),
      dt = ht(10501),
      Wt = ht(10630),
      ut = ht(10645),
      Pt = ht(10653),
      gt = ht(39821);
    const Ft = {
        youtube: lt.f,
        "person-military-pointing": Xt.f,
        sparkle: st.e,
        user: dt.g,
        wifi: Wt.faWifi,
        wrench: ut.e,
        zap: Pt.e,
        ...Tt.b
      },
      nt = new Map(Object.entries(Ft).map((tt => {
        let [pt, ht] = tt;
        return [pt, (0, gt.b)(ht)]
      })));
    let vt = !1;
    const Zt = new Set;
    const yt = 397,
      Nt = 1,
      wt = {
        translate: tt => [tt],
        keyBindingText: tt => tt,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let xt = null,
      Ht = 0,
      Vt = "none";

    function ct() {
      return Ht
    }
    const zt = new Set;

    function Et(tt) {
      return zt.add(tt), () => {
        zt.delete(tt)
      }
    }

    function St() {
      Ht++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (Dt.clear(), Mt.clear(), Ct = !1, Vt = "all") : "none" === Vt && (Vt = "notBoards");
      for (const tt of zt) tt()
    }(0, Tt.j)((() => {
      St(!1)
    })), (0, Gt.s)((() => {
      (function() {
        const tt = vt;
        return vt = !1, tt
      })() && St(!1)
    }));
    const Jt = new class {
      constructor(tt) {
        this.loaded = tt, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(Kt, `url(${(0,ft.g)()}) format("woff2")`, {
            unicodeRange: it
          }).load().then((tt => {
            document.fonts.add(tt), this.land("latin")
          }), Yt("Latin"));
          const tt = new FontFace(Kt, `url(${(0,ft.i)()}) format("woff2")`, {
            unicodeRange: qt,
            display: "swap"
          });
          document.fonts.add(tt), tt.loaded.then((() => {
            this.land("rest")
          }), Yt("rest")), this.rest = tt, this.restWanted && tt.load()
        }
        return this.latin
      }
      land(tt) {
        this.landed.add(tt), this.loaded(tt)
      }
      drawsWithout(tt, pt) {
        return !this.landed.has(tt) && ("latin" === tt || Qt.test(pt) || pt.includes("\\u"))
      }
      loadRest() {
        var tt;
        this.restWanted || (this.restWanted = !0, null === (tt = this.rest) || void 0 === tt || tt.load())
      }
      async untilLoadedFor(tt) {
        await this.load(), this.loadFor(tt), await document.fonts.load(`16px '${Kt}'`, tt).catch((pt => {
          console.warn("[bloxd-wasm-client] the text font did not load for", tt, pt)
        }))
      }
      loadFor(tt) {
        !this.restWanted && Qt.test(tt) && this.loadRest()
      }
    }((tt => {
      St(function(tt) {
        return Dt.has(tt)
      }(tt))
    }));

    function tp(tt) {
      Object.assign(wt, tt), wt.loadsFontRest && Jt.loadRest(), St(!1)
    }

    function pp(tt) {
      if (tt === xt) return;
      const pt = xt;
      xt = tt,
        function(tt) {
          if (Ct) return !0;
          const pt = tt.flatMap((tt => null === tt ? [] : [(0, rt.zc)(tt)]));
          for (const ht of Mt)
            for (const tt of pt)
              if (ht.includes(tt)) return !0;
          return !1
        }([pt, tt]) && St()
    }

    function hp(tt) {
      if ("none" === Vt || null === tt) return;
      tt(yt, "all" === Vt ? 0 : Nt, new Uint8Array(0)) && (Vt = "none")
    }
    const Lp = new Map,
      Rp = new Map;

    function Ap(tt, pt, ht) {
      var Lt;
      const Rt = ht ? `${tt}#${ht.join(",")}` : tt,
        At = Lp.get(Rt);
      if (At) return At.image;
      const bt = {
        image: null !== (Lt = Rp.get(Rt)) && void 0 !== Lt ? Lt : null
      };
      return Lp.set(Rt, bt), pt().then((async tt => {
        if (null === tt) return null;
        const pt = new Image;
        pt.crossOrigin = "anonymous", pt.src = tt, await pt.decode();
        const Lt = await createImageBitmap(pt);
        if (!ht) return Lt;
        try {
          return function(tt, pt) {
            let [ht, Lt, Rt] = pt;
            const At = (0, et.d)(tt.width, tt.height),
              {
                canvas: bt
              } = At;
            return At.drawImage(tt, 0, 0), At.globalCompositeOperation = "multiply", At.fillStyle = `rgb(${ht}, ${Lt}, ${Rt})`, At.fillRect(0, 0, bt.width, bt.height), At.globalCompositeOperation = "destination-in", At.drawImage(tt, 0, 0), bt
          }(Lt, ht)
        } finally {
          Lt.close()
        }
      })).then((tt => {
        Lp.get(Rt) === bt && Rp.delete(Rt), tt !== bt.image && (bt.image = tt, St(!1))
      }), (pt => {
        console.warn(`[bloxd-wasm-client] text icon ${tt} did not load`, pt), Lp.get(Rt) === bt && (Lp.delete(Rt), Rp.delete(Rt), null !== bt.image && St(!1))
      })), bt.image
    }(0, Ot.c)((() => {
      Rp.clear();
      for (const [tt, {
          image: pt
        }] of Lp) null !== pt && Rp.set(tt, pt);
      Lp.clear(), St(!1)
    }));
    const bp = new Set(Lt.c),
      Up = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function Gp() {
      (0, jt.g)().catch((() => {}))
    }

    function ep(tt) {
      return bp.has(tt) ? Ap(`icon:${tt}`, (async () => {
        var pt, ht;
        return null !== (pt = null === (ht = (0, Ot.j)()) || void 0 === ht ? void 0 : ht.textureUrl(tt)) && void 0 !== pt ? pt : (await (0, jt.c)()).ingameIconUrl(tt)
      })) : null
    }
    let kp = "unasked";
    const mp = {
      get canSeeRealPlayerNames() {
        return kt.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return kt.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return xt
      },
      shownPlayerName: tt => (0, mt.g)(tt, wt.hiddenNames),
      translate: (tt, pt) => {
        const ht = "object" === typeof pt && null !== pt ? pt : void 0;
        return wt.translate(tt, (0, mt.h)(ht, wt.hiddenNames))
      },
      keyBindingText: tt => wt.keyBindingText(tt),
      socialBadge: tt => wt.socialBadge(tt, wt.hiddenNames),
      iconImage: function(tt) {
        if (bp.has(tt)) return ep(tt);
        if ("unasked" === kp && (kp = "loading", (0, Ut.f)().then((() => {
            kp = "in", St(!1)
          }), (tt => {
            kp = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", tt)
          }))), "in" !== kp) return null;
        const pt = (0, bt.c)(tt),
          ht = void 0 === pt ? void 0 : (0, At.itemTypeNameOf)(pt);
        if ("Gun" === ht) return null;
        const Lt = (0, Ut.b)(tt),
          Gt = void 0 !== ht && Up.has(ht);
        if (Gt && void 0 === Lt) return null;
        const et = void 0 !== pt && "GrayscaleArmour" === (0, At.itemTypeOf)(pt) || Object.hasOwn(Rt.e, tt),
          kt = null !== Lt && void 0 !== Lt ? Lt : tt;
        return Ap(Gt ? `block:${kt}` : `item:${kt}`, (async () => {
          var tt, pt;
          const ht = (0, Ot.j)(),
            Lt = await (0, jt.g)();
          return null !== (tt = null !== (pt = null === ht || void 0 === ht ? void 0 : ht.textureUrl(kt)) && void 0 !== pt ? pt : Lt.itemSpriteUrl(kt)) && void 0 !== tt ? tt : Gt ? null : Lt.notFoundUrl()
        }), et ? (0, Rt.h)(tt) : void 0)
      },
      effectImage: ep,
      rankIcon: function(tt) {
        const pt = nt.get(tt);
        if (pt) return pt;
        const ht = (0, Gt.e)(tt, (0, Gt.j)(tt));
        if (!ht) return (0, Gt.f)("brands") && (0, Gt.f)("solid") ? Zt.has(tt) || (Zt.add(tt), console.warn(`[bloxd-wasm-client] unknown rank icon "${tt}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : vt = !0, null;
        const Lt = (0, gt.b)(ht);
        return nt.set(tt, Lt), Lt
      },
      glyphsShown: tt => {
        Jt.loadFor(tt)
      },
      boardDrawn: (tt, pt) => {
        ! function(tt, pt, ht) {
          for (const Lt of Bt) ht.drawsWithout(Lt, tt) && Dt.add(Lt);
          !pt || Ct || Mt.has(tt) || (Mt.add(tt), Mt.size > 64 && (Mt.clear(), Ct = !0))
        }(tt, pt, Jt)
      }
    }
  },
  39913: (tt, pt, ht) => {
    function Lt() {
      return ht(39921)
    }

    function Rt() {
      return ht(39923)
    }

    function At(tt) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(tt)
    }
    ht.d(pt, {
      e: () => At,
      g: () => Lt,
      i: () => Rt
    })
  },
  39921: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39923: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);