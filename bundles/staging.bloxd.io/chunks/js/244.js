export const id = 244;
export const ids = [244];
export const modules = {
  37710: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt,
      f: () => Wt
    });
    var dt = bt(4512);
    let qt = null,
      Kt = null;

    function Wt() {
      return Kt ??= bt.e(242).then((() => bt(37589))).then((tt => {
        let {
          ITEM_SPRITES: jt,
          ITEM_SPRITES_WITHOUT_FILE: bt,
          ITEM_FILES_WITHOUT_SPRITE: Kt
        } = tt;
        qt = function(tt, jt, bt) {
          const qt = new Set,
            Kt = (0, dt.w)(jt);
          let Wt = 0;
          for (const [dt, Dt] of tt.entries()) dt === Kt[Wt] ? Wt++ : qt.add(Dt);
          if ("" !== bt)
            for (const Dt of bt.split(dt.t)) qt.add(Dt);
          return qt
        }(jt.split(dt.t), bt, Kt)
      }), (tt => {
        throw Kt = null, tt
      })), Kt
    }

    function Dt(tt) {
      var jt, bt;
      return null !== (jt = null === (bt = qt) || void 0 === bt ? void 0 : bt.has(tt)) && void 0 !== jt && jt
    }
  },
  37701: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Jt,
      d: () => Qt,
      e: () => Dt,
      h: () => Ct
    });
    var dt = bt(2067);
    let qt = null,
      Kt = 0;
    const Wt = new Set;

    function Dt() {
      return qt
    }

    function Qt() {
      return Kt
    }

    function Ct(tt) {
      qt = tt, Kt++, (0, dt.b)();
      for (const jt of Wt) jt()
    }

    function Jt(tt) {
      Wt.add(tt)
    }
  },
  37707: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt,
      d: () => Dt
    });
    var dt = bt(37710);
    let qt = null,
      Kt = null;

    function Wt() {
      return qt ??= bt.e(74).then((() => bt(43018))).catch((tt => {
        throw qt = null, tt
      })), qt
    }

    function Dt() {
      return Kt ??= Promise.all([Wt(), (0, dt.f)()]).then((tt => {
        let [jt] = tt;
        return jt
      }), (tt => {
        throw Kt = null, tt
      })), Kt
    }
  },
  37631: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Bt
    });
    var dt = bt(5224),
      qt = bt(1295),
      Kt = bt(628),
      Wt = bt(2167),
      Dt = bt(37638),
      Qt = bt(37628);
    const Ct = 10,
      Jt = 3,
      Vt = 3,
      pt = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      It = 64,
      Tt = 69,
      nt = {
        icon: Wt.e,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "#f38ab6",
          iconShadowRGB: "black"
        },
        visible: !0
      };

    function ot(tt) {
      return "object" !== typeof tt || null === tt || Array.isArray(tt) ? void 0 : tt
    }
    const rt = new Set(dt.e);

    function it(tt, jt) {
      return "string" === typeof tt ? (0, Qt.t)(tt, jt) : jt
    }

    function Rt(tt) {
      return it(tt.width, Jt)
    }

    function zt(tt, jt) {
      var bt;
      const dt = null !== (bt = tt.applyTo) && void 0 !== bt ? bt : "both";
      return "both" === dt || dt === jt
    }

    function lt(tt) {
      const jt = Rt(tt);
      return "glow" === tt.style ? jt * Vt : Math.ceil(jt / 2) + 1
    }

    function Bt(tt, jt, bt) {
      var dt, Wt;
      const Jt = null !== (dt = ot(tt.info)) && void 0 !== dt ? dt : {},
        Bt = "string" === typeof tt.name ? tt.name : "",
        Yt = Jt.subtitle;
      if (Array.isArray(Jt.content) && 0 === Jt.content.length && !(Array.isArray(Yt) && Yt.length > 0)) return null;
      const Nt = "number" === typeof tt.hideNameSeed ? tt.hideNameSeed : null,
        vt = "" === Bt || !0 === tt.mesh ? Bt : (0, qt.d)(Bt, !bt.canSeeRealPlayerNames, Nt);
      if (!vt && !Jt.content) return null;
      const Ot = "string" === typeof tt.colour ? tt.colour : "default",
        St = Object.hasOwn(Kt.w, Ot) ? Kt.w[Ot] : void 0,
        Mt = Jt.content ? (0, Qt.i)(Jt.content, Qt.e.DEFAULT_FONT_SIZE, bt, St) : [{
          kind: "text",
          text: vt,
          size: Qt.e.DEFAULT_FONT_SIZE,
          colour: St
        }],
        Ht = [],
        ct = "boolean" === typeof tt.player ? tt.player : Array.isArray(tt.ranks),
        st = ct ? (0, Dt.k)(Jt.backgroundColor) : null;
      st && Ht.push({
        kind: "rank",
        rank: st
      });
      for (const qt of Array.isArray(tt.ranks) ? tt.ranks : []) {
        const tt = (0, Qt.w)(qt);
        null !== tt && void 0 !== tt && tt.nameTag && tt.visible && Ht.push({
          kind: "rank",
          rank: tt
        })
      }
      Ht.push(...Mt), ct && "" !== Bt && bt.isFriend(Bt) && Ht.push({
        kind: "rank",
        rank: nt
      }), "number" === typeof tt.OW && Ht.push({
        kind: "text",
        text: ` ${tt.OW}m`,
        size: Qt.e.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const mt = Yt ? (0, Qt.i)(Yt, Qt.e.DEFAULT_SUBTITLE_FONT_SIZE, bt) : null,
        et = "string" === typeof Jt.backgroundColor ? Jt.backgroundColor : "#22283b",
        Ut = "string" === typeof Jt.subtitleBackgroundColor ? Jt.subtitleBackgroundColor : "#1a1e2d",
        Gt = ot(Jt.healthbar),
        xt = ot(Jt.border),
        ht = Array.isArray(tt.effects) ? tt.effects.filter((tt => "string" === typeof tt && rt.has(tt))) : [],
        Zt = "number" === typeof tt.health ? Math.max(0, Math.min(1, tt.health)) : null,
        Pt = (0, Qt.f)(Ht, jt, bt),
        ut = (0, Qt.f)(null !== mt && void 0 !== mt ? mt : [], jt, bt),
        gt = {
          width: Qt.e.EFFECT_ICON_SIZE * ht.length,
          height: ht.length > 0 ? Qt.e.EFFECT_ICON_SIZE : 0
        },
        Xt = xt && zt(xt, "nametag") ? lt(xt) : 0,
        Et = it(null === Gt || void 0 === Gt ? void 0 : Gt.height, Ct),
        Ft = xt && zt(xt, "healthbar") ? lt(xt) : 0,
        yt = "never" === (null !== (Wt = null === Gt || void 0 === Gt ? void 0 : Gt.display) && void 0 !== Wt ? Wt : "onDamage") ? 0 : Et + Ft,
        Lt = Math.max(gt.height, Xt),
        kt = Math.max(Qt.e.VERTICAL_PADDING, yt, Xt);
      let ft = Math.max(Pt.width, ut.width, gt.width);
      if (xt) {
        const tt = lt(xt) + Qt.e.HORIZONTAL_PADDING / 2;
        ft = Math.max(ft, Math.max(Pt.width, ut.width) + Qt.e.HORIZONTAL_PADDING + 2 * tt)
      }
      const wt = Pt.height + ut.height + Lt + kt,
        At = Pt.width + Qt.e.HORIZONTAL_PADDING,
        tj = ut.width + Qt.e.HORIZONTAL_PADDING,
        jj = Math.max(At, tj),
        bj = (ft - jj) / 2,
        dj = Math.max(gt.height, Xt);
      return {
        width: ft,
        height: wt,
        draw: tt => {
          const jt = [];
          if (tt.fillStyle = et, tt.fillRect(bj, dj, jj, Pt.height), (0, Qt.q)(Ht, (ft - At) / 2 + Qt.e.HORIZONTAL_PADDING / 2, dj, Pt.height, tt, bt, jt), mt) {
            const dt = dj + Pt.height;
            tt.fillStyle = Ut, tt.fillRect(bj, dt, jj, ut.height), (0, Qt.q)(mt, (ft - tj) / 2 + Qt.e.HORIZONTAL_PADDING / 2, dt, ut.height, tt, bt, jt)
          }
          let dt = null;
          if (null !== Zt) {
            const jt = wt - Et - Ft;
            null !== Gt && void 0 !== Gt && Gt.backgroundColour && (tt.fillStyle = Gt.backgroundColour, tt.fillRect(bj, jt, jj, Et)), tt.fillStyle = function(tt, jt) {
              const bt = null === tt || void 0 === tt ? void 0 : tt.foregroundColour;
              if ("string" === typeof bt) return bt;
              const dt = [...Array.isArray(bt) && bt.length > 0 ? bt : pt].sort(((tt, jt) => tt.healthFraction - jt.healthFraction)),
                qt = dt.find((tt => jt <= tt.healthFraction));
              return (null !== qt && void 0 !== qt ? qt : dt[dt.length - 1]).colour
            }(Gt, Zt), tt.fillRect(bj, jt, Math.round(jj * Zt), Et), dt = {
              x: bj,
              y: jt,
              width: jj,
              height: Et
            }
          }
          if (xt) {
            const jt = [];
            zt(xt, "nametag") && jt.push({
              x: bj,
              y: dj,
              width: jj,
              height: Pt.height + (mt ? ut.height : 0)
            }), dt && zt(xt, "healthbar") && jt.push(dt), jt.length > 0 && function(tt, jt, bt) {
              const dt = Rt(jt),
                qt = dt / 2,
                Kt = tt => tt.width > 0 && tt.height > 0,
                Wt = bt.map((tt => ({
                  x: tt.x + qt,
                  y: tt.y + qt,
                  width: tt.width - dt,
                  height: tt.height - dt
                }))).filter(Kt);
              if (0 === Wt.length) return;
              const Dt = jt => {
                const bt = jt.filter(Kt);
                if (0 !== bt.length) {
                  tt.beginPath();
                  for (const jt of bt) tt.rect(jt.x, jt.y, jt.width, jt.height);
                  tt.stroke()
                }
              };
              if (tt.save(), tt.strokeStyle = jt.colour, tt.lineWidth = dt, tt.lineJoin = "round", "glow" === jt.style) tt.shadowColor = jt.colour, tt.shadowBlur = dt * Vt, Dt(Wt), Dt(Wt);
              else if ("double" === jt.style) {
                Dt(Wt);
                const tt = dt + 2;
                Dt(Wt.map((jt => ({
                  x: jt.x + tt,
                  y: jt.y + tt,
                  width: jt.width - 2 * tt,
                  height: jt.height - 2 * tt
                }))))
              } else Dt(Wt);
              tt.restore()
            }(tt, xt, jt)
          }(0, Qt.m)(jt, tt);
          for (let qt = 0; qt < ht.length; qt++) {
            const jt = bt.effectImage(ht[qt]);
            jt && (tt.imageSmoothingEnabled = !1, tt.drawImage(jt, 5 + Tt * qt, 5, It, It))
          }
        }
      }
    }
  },
  37628: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Kt,
      f: () => it,
      i: () => It,
      m: () => lt,
      p: () => zt,
      q: () => Rt,
      t: () => Ct,
      w: () => Vt
    });
    var dt = bt(628),
      qt = bt(331);
    const Kt = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      Wt = 41;

    function Dt(tt) {
      return `bolder ${tt}px 'Jetbrains Mono'`
    }

    function Qt(tt) {
      return "object" === typeof tt && null !== tt
    }

    function Ct(tt, jt) {
      const bt = "number" === typeof tt ? tt : "string" === typeof tt ? Number(tt.replace("px", "")) : NaN;
      return Number.isFinite(bt) && bt > 0 ? bt : jt
    }

    function Jt(tt) {
      return Qt(tt) ? tt : void 0
    }

    function Vt(tt) {
      const jt = "number" === typeof tt ? dt.A[tt] : tt;
      return "string" === typeof jt && Object.hasOwn(dt.k, jt) ? dt.k[jt] : void 0
    }

    function pt(tt, jt) {
      return "string" === typeof tt ? tt : Qt(tt) ? "string" === typeof tt.translationKey ? jt.translate(tt.translationKey, tt.params).map((tt => "string" === typeof tt ? tt : tt.icon)).join("") : "string" === typeof tt.entityName ? jt.shownPlayerName(tt.entityName) : "" : void 0 === tt || null === tt ? "" : String(tt)
    }

    function It(tt, jt, bt, dt) {
      if (!Array.isArray(tt)) return [];
      const Wt = [];
      for (const Tt of tt) {
        var Dt, Vt;
        if (Qt(Tt) && "chatTag" in Tt) {
          Wt.push({
            kind: "rank",
            rank: Tt
          });
          continue
        }
        if (Qt(Tt) && "icon" in Tt && !("mainRGB" in Tt)) {
          var It;
          Wt.push({
            kind: "icon",
            icon: String(Tt.icon),
            size: Ct(null === (It = Jt(Tt.style)) || void 0 === It ? void 0 : It.fontSize, Kt.DEFAULT_FONT_SIZE)
          });
          continue
        }
        if (Qt(Tt) && (0, qt.Db)(Tt)) {
          Wt.push({
            kind: "text",
            text: "",
            size: jt,
            colour: dt
          });
          continue
        }
        let tt, nt;
        Qt(Tt) && (0, qt.zb)(Tt) ? (tt = bt.keyBindingText(String(Tt.action)), nt = Jt(Tt.style)) : Qt(Tt) && "str" in Tt ? (tt = Tt.str, nt = Jt(Tt.style)) : tt = Tt;
        const ot = Ct(null === (Dt = nt) || void 0 === Dt ? void 0 : Dt.fontSize, jt),
          rt = null !== (Vt = (0, qt.fc)(nt)) && void 0 !== Vt ? Vt : dt;
        if (Qt(tt) && "string" === typeof tt.translationKey) {
          const jt = bt.translate(tt.translationKey, tt.params);
          if (jt.some((tt => "string" !== typeof tt))) {
            for (const tt of jt) Wt.push("string" === typeof tt ? {
              kind: "text",
              text: tt,
              size: ot,
              colour: rt
            } : {
              kind: "icon",
              icon: tt.icon,
              size: ot
            });
            continue
          }
        }
        Wt.push({
          kind: "text",
          text: pt(tt, bt),
          size: ot,
          colour: rt
        })
      }
      return Wt
    }

    function Tt(tt) {
      return void 0 !== tt && "rank" !== tt.kind
    }

    function nt(tt, jt) {
      const bt = Tt(tt),
        dt = Tt(jt);
      return void 0 === tt && !dt || !bt && void 0 === jt ? 0 : bt !== dt ? .5 * Kt.HORIZONTAL_PADDING : 0
    }

    function ot(tt) {
      return "rank" === tt.kind ? Kt.DEFAULT_FONT_SIZE : tt.size
    }

    function rt(tt, jt, bt) {
      return "icon" === tt.kind ? tt.size : "rank" === tt.kind ? function(tt, jt) {
        const bt = jt.rankIcon(tt.rank.icon);
        return bt ? Wt * (bt.width / bt.height) : Wt
      }(tt, bt) + Kt.HORIZONTAL_PADDING : (bt.glyphsShown(tt.text), jt.font = Dt(tt.size), jt.measureText(tt.text).width)
    }

    function it(tt, jt, bt) {
      if (0 === tt.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let dt = 0;
      for (const Kt of tt) dt = Math.max(dt, ot(Kt));
      const qt = [];
      let Wt = nt(void 0, tt[0]);
      for (let Kt = 0; Kt < tt.length; Kt++) {
        const dt = Wt;
        Wt += rt(tt[Kt], jt, bt), Wt += nt(tt[Kt], tt[Kt + 1]), qt.push({
          x: dt,
          width: Wt - dt
        })
      }
      return {
        width: Wt,
        height: dt + Kt.VERTICAL_PADDING,
        sizes: qt
      }
    }

    function Rt(tt, jt, bt, dt, qt, Kt, Wt) {
      jt += nt(void 0, tt[0]);
      for (let Dt = 0; Dt < tt.length; Dt++) {
        const Qt = zt(tt[Dt], jt, bt, dt, qt, Kt, Wt);
        jt += 0 === Qt ? 0 : Qt + nt(tt[Dt], tt[Dt + 1])
      }
    }

    function zt(tt, jt, bt, dt, qt, Qt, Ct, Jt) {
      var Vt;
      if ("icon" === tt.kind) {
        const dt = Qt.iconImage(tt.icon);
        return dt && Ct.push({
          image: dt,
          x: jt,
          y: bt + Kt.VERTICAL_PADDING / 2,
          size: tt.size
        }), tt.size
      }
      if ("rank" === tt.kind) {
        const Dt = null !== Jt && void 0 !== Jt ? Jt : rt(tt, qt, Qt);
        return function(tt, jt, bt, dt, qt, Dt, Qt) {
          var Ct, Jt;
          const {
            rank: Vt
          } = tt;
          Dt.fillStyle = Vt.mainRGB, Dt.fillRect(jt, bt, dt, qt);
          const pt = Qt.rankIcon(Vt.icon);
          if (!pt) return;
          const It = Wt / pt.height,
            Tt = jt + (dt - pt.width * It) / 2,
            nt = bt + (qt - Wt) / 2,
            ot = new Path2D(pt.path),
            rt = Kt.TEXT_SHADOW_WIDTH,
            it = (null === (Ct = Vt.nameTag) || void 0 === Ct ? void 0 : Ct.iconShadowRGB) || "black";
          for (const Kt of [-1, 1])
            for (const tt of [-1, 1]) Bt(Dt, ot, Tt + rt * Kt, nt + rt * tt, It, it);
          Bt(Dt, ot, Tt, nt, It, (null === (Jt = Vt.nameTag) || void 0 === Jt ? void 0 : Jt.iconRGB) || "white")
        }(tt, jt, bt, Dt, dt, qt, Qt), Dt
      }
      if (0 === tt.text.length) return 0;
      const pt = Dt(tt.size);
      qt.font = pt;
      const It = null !== Jt && void 0 !== Jt ? Jt : qt.measureText(tt.text).width;
      return function(tt, jt, bt, dt, qt, Wt) {
        const Dt = Kt.TEXT_SHADOW_WIDTH;
        Wt.font = dt, Wt.fillStyle = "black";
        for (const Kt of [-1, 1])
          for (const dt of [-1, 1]) Wt.fillText(tt, jt + Dt * Kt, bt + Dt * dt);
        Wt.fillStyle = qt, Wt.fillText(tt, jt, bt)
      }(tt.text, jt, bt + dt - Kt.VERTICAL_PADDING + 5, pt, null !== (Vt = tt.colour) && void 0 !== Vt ? Vt : "white", qt), It
    }

    function lt(tt, jt) {
      for (const {
          image: bt,
          x: dt,
          y: qt,
          size: Kt
        }
        of tt) jt.imageSmoothingEnabled = !1, jt.drawImage(bt, dt, qt, Kt, Kt)
    }

    function Bt(tt, jt, bt, dt, qt, Kt) {
      tt.save(), tt.translate(bt, dt), tt.scale(qt, qt), tt.fillStyle = Kt, tt.fill(jt), tt.restore()
    }
  },
  37697: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => kt,
      h: () => bj,
      k: () => Xt,
      m: () => Ft,
      o: () => yt,
      s: () => Lt,
      t: () => Kj,
      x: () => Et,
      A: () => ut
    });
    var dt = bt(5224),
      qt = bt(5251),
      Kt = bt(35472),
      Wt = bt(4507),
      Dt = bt(4504),
      Qt = bt(1452),
      Ct = bt(37613),
      Jt = bt(75),
      Vt = bt(1290),
      pt = bt(37638),
      It = bt(37701),
      Tt = bt(37707),
      nt = bt(9289),
      ot = bt(8702),
      rt = bt(8882),
      it = bt(9007),
      Rt = bt(9159),
      zt = bt(9176);
    const lt = {
      youtube: nt.h,
      "person-military-pointing": ot.i,
      sparkle: rt.h,
      user: it.i,
      wrench: Rt.f,
      zap: zt.g,
      ...pt.c
    };

    function Bt(tt) {
      const [jt, bt, , , dt] = tt.icon;
      return {
        width: jt,
        height: bt,
        path: "string" === typeof dt ? dt : dt.join(" ")
      }
    }
    const Yt = new Map(Object.entries(lt).map((tt => {
      let [jt, bt] = tt;
      return [jt, Bt(bt)]
    })));
    let Nt = !1;
    const vt = new Set;
    var Ot = bt(37713);
    const St = "Jetbrains Mono",
      Mt = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      Ht = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function ct(tt) {
      return tt.split(",").map((tt => {
        const [jt, bt = jt] = tt.slice(2).split("-");
        return [parseInt(jt, 16), parseInt(bt, 16)]
      }))
    }
    const st = {
        latin: ct(Mt),
        rest: ct(Ht)
      },
      mt = new RegExp(`[${st.rest.map((tt=>{let[jt,bt]=tt;return`\\u{${jt.toString(16)}}-\\u{${bt.toString(16)}}`})).join("")}]`, "u");

    function et(tt) {
      return jt => {
        console.warn(`[bloxd-wasm-client] the text font's ${tt} file did not load`, jt)
      }
    }
    const Ut = 397,
      Gt = 1,
      xt = {
        translate: tt => [tt],
        keyBindingText: tt => tt,
        isFriend: () => !1,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let ht = null,
      Zt = 0,
      Pt = "none";

    function ut() {
      return Zt
    }
    const gt = new Set;

    function Xt(tt) {
      return gt.add(tt), () => {
        gt.delete(tt)
      }
    }

    function Et() {
      Zt++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? Pt = "all" : "none" === Pt && (Pt = "notBoards");
      for (const tt of gt) tt()
    }(0, pt.n)((() => {
      Et(!1)
    })), (0, Qt.y)((() => {
      (function() {
        const tt = Nt;
        return Nt = !1, tt
      })() && Et(!1)
    }));
    const Ft = new class {
      constructor(tt) {
        this.loaded = tt, this.latin = null, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(St, `url(${(0,Ot.g)()}) format("woff2")`, {
            unicodeRange: Mt
          }).load().then((tt => {
            document.fonts.add(tt), this.loaded()
          }), et("Latin"));
          const tt = new FontFace(St, `url(${(0,Ot.h)()}) format("woff2")`, {
            unicodeRange: Ht,
            display: "swap"
          });
          document.fonts.add(tt), tt.loaded.then((() => {
            this.loaded()
          }), et("rest")), this.rest = tt, this.restWanted && tt.load()
        }
        return this.latin
      }
      loadRest() {
        var tt;
        this.restWanted || (this.restWanted = !0, null === (tt = this.rest) || void 0 === tt || tt.load())
      }
      async untilLoadedFor(tt) {
        await this.load(), this.loadFor(tt), await document.fonts.load(`16px '${St}'`, tt).catch((jt => {
          console.warn("[bloxd-wasm-client] the text font did not load for", tt, jt)
        }))
      }
      loadFor(tt) {
        !this.restWanted && mt.test(tt) && this.loadRest()
      }
    }(Et);

    function yt(tt) {
      Object.assign(xt, tt), xt.loadsFontRest && Ft.loadRest(), Et(!1)
    }

    function Lt(tt) {
      tt !== ht && (ht = tt, Et())
    }

    function kt(tt) {
      if ("none" === Pt || null === tt) return;
      tt(Ut, "all" === Pt ? 0 : Gt, new Uint8Array(0)) && (Pt = "none")
    }
    const ft = new Map,
      wt = new Map;

    function At(tt, jt, bt) {
      var dt;
      const qt = bt ? `${tt}#${bt.join(",")}` : tt,
        Kt = ft.get(qt);
      if (Kt) return Kt.image;
      const Wt = {
        image: null !== (dt = wt.get(qt)) && void 0 !== dt ? dt : null
      };
      return ft.set(qt, Wt), jt().then((async tt => {
        if (null === tt) return null;
        const jt = new Image;
        jt.crossOrigin = "anonymous", jt.src = tt, await jt.decode();
        const dt = await createImageBitmap(jt);
        if (!bt) return dt;
        try {
          return function(tt, jt) {
            let [bt, dt, qt] = jt;
            const Kt = (0, Ct.h)(tt.width, tt.height),
              {
                canvas: Wt
              } = Kt;
            return Kt.drawImage(tt, 0, 0), Kt.globalCompositeOperation = "multiply", Kt.fillStyle = `rgb(${bt}, ${dt}, ${qt})`, Kt.fillRect(0, 0, Wt.width, Wt.height), Kt.globalCompositeOperation = "destination-in", Kt.drawImage(tt, 0, 0), Wt
          }(dt, bt)
        } finally {
          dt.close()
        }
      })).then((tt => {
        ft.get(qt) === Wt && wt.delete(qt), tt !== Wt.image && (Wt.image = tt, Et(!1))
      }), (jt => {
        console.warn(`[bloxd-wasm-client] text icon ${tt} did not load`, jt), ft.get(qt) === Wt && (ft.delete(qt), wt.delete(qt), null !== Wt.image && Et(!1))
      })), Wt.image
    }(0, It.b)((() => {
      wt.clear();
      for (const [tt, {
          image: jt
        }] of ft) null !== jt && wt.set(tt, jt);
      ft.clear(), Et(!1)
    }));
    const tj = new Set(dt.e),
      jj = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function bj() {
      (0, Tt.d)().catch((() => {}))
    }

    function dj(tt) {
      return tj.has(tt) ? At(`icon:${tt}`, (async () => {
        var jt, bt;
        return null !== (jt = null === (bt = (0, It.e)()) || void 0 === bt ? void 0 : bt.textureUrl(tt)) && void 0 !== jt ? jt : (await (0, Tt.b)()).ingameIconUrl(tt)
      })) : null
    }
    let qj = "unasked";
    const Kj = {
      get canSeeRealPlayerNames() {
        return Jt.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return Jt.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return ht
      },
      shownPlayerName: tt => (0, Vt.g)(tt, xt.hiddenNames),
      translate: (tt, jt) => {
        const bt = "object" === typeof jt && null !== jt ? jt : void 0;
        return xt.translate(tt, (0, Vt.h)(bt, xt.hiddenNames))
      },
      keyBindingText: tt => xt.keyBindingText(tt),
      isFriend: tt => xt.isFriend(tt, xt.hiddenNames),
      iconImage: function(tt) {
        if (tj.has(tt)) return dj(tt);
        if ("unasked" === qj && (qj = "loading", (0, Dt.e)().then((() => {
            qj = "in", Et(!1)
          }), (tt => {
            qj = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", tt)
          }))), "in" !== qj) return null;
        const jt = (0, Wt.b)(tt),
          bt = void 0 === jt ? void 0 : (0, Kt.itemTypeNameOf)(jt);
        if ("Gun" === bt) return null;
        const dt = (0, Dt.b)(tt),
          Qt = void 0 !== bt && jj.has(bt);
        if (Qt && void 0 === dt) return null;
        const Ct = void 0 !== jt && "GrayscaleArmour" === (0, Kt.itemTypeOf)(jt) || Object.hasOwn(qt.e, tt),
          Jt = null !== dt && void 0 !== dt ? dt : tt;
        return At(Qt ? `block:${Jt}` : `item:${Jt}`, (async () => {
          var tt, jt;
          const bt = (0, It.e)(),
            dt = await (0, Tt.d)();
          return null !== (tt = null !== (jt = null === bt || void 0 === bt ? void 0 : bt.textureUrl(Jt)) && void 0 !== jt ? jt : dt.itemSpriteUrl(Jt)) && void 0 !== tt ? tt : Qt ? null : dt.notFoundUrl()
        }), Ct ? (0, qt.f)(tt) : void 0)
      },
      effectImage: dj,
      rankIcon: function(tt) {
        const jt = Yt.get(tt);
        if (jt) return jt;
        const bt = (0, Qt.i)(tt, (0, Qt.n)(tt));
        if (!bt) return (0, Qt.m)("brands") && (0, Qt.m)("solid") ? vt.has(tt) || (vt.add(tt), console.warn(`[bloxd-wasm-client] unknown rank icon "${tt}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : Nt = !0, null;
        const dt = Bt(bt);
        return Yt.set(tt, dt), dt
      },
      glyphsShown: tt => {
        Ft.loadFor(tt)
      }
    }
  },
  37607: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => ot,
      e: () => Pt,
      f: () => Ht,
      g: () => mt
    });
    var dt = bt(37689),
      qt = bt(37613),
      Kt = bt(37620),
      Wt = bt(37628);

    function Dt(tt, jt, bt) {
      const dt = "object" === typeof tt && null !== tt ? tt : {},
        qt = function(tt, jt, bt) {
          if (!Array.isArray(tt) || 0 === tt.length) return [];
          const dt = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const Dt of (0, Wt.i)(tt, Wt.e.DEFAULT_FONT_SIZE, bt)) {
            if ("text" !== Dt.kind) {
              dt[dt.length - 1].items.push({
                content: Dt,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === Dt.text.length) continue;
            const tt = dt[dt.length - 1].items.reduce(((tt, jt) => tt + ("text" === jt.content.kind ? (0, Kt.e)(jt.content.text) : jt.chars)), 0);
            (0, Kt.i)(Dt.text, tt).forEach(((tt, jt) => {
              jt > 0 && dt.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), tt.length > 0 && dt[dt.length - 1].items.push({
                content: {
                  ...Dt,
                  text: tt
                },
                chars: tt.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let qt = Wt.e.VERTICAL_PADDING / 2;
          for (const Kt of dt) {
            if (0 === Kt.items.length) continue;
            const {
              width: tt,
              height: dt,
              sizes: Dt
            } = (0, Wt.f)(Kt.items.map((tt => tt.content)), jt, bt);
            Kt.items.forEach(((tt, jt) => {
              tt.size = Dt[jt]
            })), Kt.width = tt, Kt.height = dt, Kt.y = qt, qt += dt + Wt.e.LINE_SPACING
          }
          return dt
        }(dt.content, jt, bt);
      let Dt = 0,
        Qt = Wt.e.VERTICAL_PADDING,
        Ct = 0;
      for (const Kt of qt) {
        Dt = Math.max(Dt, Kt.width + 2 * Wt.e.HORIZONTAL_PADDING), Qt += Kt.height + Wt.e.LINE_SPACING;
        for (const tt of Kt.items) Ct += tt.chars
      }
      const Jt = "string" === typeof dt.backgroundColor ? dt.backgroundColor : "#22283b";
      return {
        width: Dt,
        height: Qt,
        chars: Ct,
        draw: (tt, jt) => {
          const dt = [];
          if (tt.fillStyle = Jt, tt.fillRect(0, 0, Dt, Qt), null === jt)
            for (const Kt of qt) Kt.items.length > 0 && (0, Wt.q)(Kt.items.map((tt => tt.content)), 0, Kt.y, Kt.height, tt, bt, dt);
          else {
            let Kt = 0;
            for (const Dt of qt)
              for (const qt of Dt.items) {
                if (Kt >= jt) break;
                const Qt = "text" === qt.content.kind ? {
                  ...qt.content,
                  text: qt.content.text.substring(0, jt - Kt)
                } : qt.content;
                (0, Wt.p)(Qt, qt.size.x, Dt.y, Dt.height, tt, bt, dt, qt.size.width), Kt += qt.chars
              }
          }(0, Wt.m)(dt, tt)
        }
      }
    }
    var Qt = bt(37631),
      Ct = bt(37682);
    const Jt = 256,
      Vt = 1024,
      pt = {
        width: 1,
        height: 7 / 8
      };
    var It = bt(37695);
    const Tt = {
      leaderboard: ""
    };
    var nt = bt(37697);
    const ot = {
        Nametag: 1,
        MultilineText: 2,
        Board: 3,
        Leaderboard: 4
      },
      rt = 2048,
      it = 256,
      Rt = 10,
      zt = 4,
      lt = 65536,
      Bt = new TextDecoder;
    let Yt = nt.t,
      Nt = -1;
    const vt = new Map,
      Ot = new Map;
    let St = 0;
    const Mt = new TextEncoder;

    function Ht(tt, jt) {
      const bt = Mt.encode(JSON.stringify(jt)),
        dt = new Uint8Array(bt.length + 1);
      return dt[0] = tt, dt.set(bt, 1), dt
    }
    const ct = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        OW: null,
        hideNameSeed: null
      },
      st = [Ht(ot.Nametag, ct), Ht(ot.Nametag, {
        ...ct,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), Ht(ot.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...dt.c.map(((tt, jt) => Ht(ot.Board, {
        shared: {
          text: "Ag",
          textSize: jt
        },
        w: 0,
        h: 0
      })))];

    function mt(tt) {
      nt.m.load().then((() => {
        if (tt()) return;
        const jt = (0, qt.h)(1, 1, {
          willReadFrequently: !0
        });
        var bt;
        jt && (bt = jt.canvas, st.map((tt => Pt(tt, bt))))
      }))
    }
    let et = nt.A;

    function Ut() {
      vt.clear(), Ot.clear()
    }

    function Gt(tt, jt) {
      const bt = tt.get(jt);
      return void 0 !== bt && (tt.delete(jt), tt.set(jt, bt)), bt
    }

    function xt(tt, jt, bt) {
      tt.set(jt, bt), tt.size > it && tt.delete(tt.keys().next().value)
    }

    function ht(tt, jt, bt) {
      if (tt === ot.Nametag) {
        let tt = Gt(vt, jt);
        return void 0 === tt && (tt = (0, Qt.e)(JSON.parse(jt), bt, Yt), xt(vt, jt, tt)), tt
      }
      if (tt === ot.MultilineText) {
        var qt;
        const tt = JSON.parse(jt),
          dt = JSON.stringify(null !== (qt = tt.box) && void 0 !== qt ? qt : null),
          Kt = "number" === typeof tt.shown ? tt.shown : null;
        let Wt = Gt(Ot, dt);
        void 0 === Wt && (Wt = Dt(tt.box, bt, Yt), xt(Ot, dt, Wt));
        const Qt = null === Kt ? null : Math.min(Math.max(0, Math.floor(Kt)), Wt.chars),
          Ct = Wt;
        return {
          width: Ct.width,
          height: Ct.height,
          draw: tt => {
            Ct.draw(tt, Qt)
          }
        }
      }
      if (tt === ot.Board) return function(tt, jt) {
        var bt;
        if (!jt.canSeePlayerWrittenText) return null;
        const {
          shared: qt,
          w: Kt = 0,
          h: Wt = 0
        } = tt, Dt = !Kt;
        let Qt;
        if (Dt) {
          var It, Tt;
          Qt = null !== (It = null === qt || void 0 === qt || null === (Tt = qt.text) || void 0 === Tt ? void 0 : Tt.toString()) && void 0 !== It ? It : ""
        } else {
          if ("string" !== typeof(null === qt || void 0 === qt ? void 0 : qt.text)) return null;
          Qt = qt.text
        }
        if ("" === Qt.trim()) return null;
        const nt = null !== (bt = null === qt || void 0 === qt ? void 0 : qt.textSize) && void 0 !== bt ? bt : 0,
          ot = dt.c[nt].ingameFontSize;
        let rt = pt,
          it = Jt;
        Dt || (Qt = (0, dt.t)(Qt, nt, Kt, Wt), rt = (0, dt.B)(Kt, Wt), it = Math.min(Jt, Vt / Math.max(rt.width, rt.height)));
        const Rt = Math.round(it * rt.width),
          zt = Math.round(it * rt.height),
          lt = it / Jt;
        return {
          width: Rt,
          height: zt,
          draw: tt => {
            Ct.e.fontSize = ot * lt, Ct.e.fontWeight = "bold", Ct.e.font = "'Jetbrains Mono', monospace", Ct.e.drawText(tt, Qt, 0, (-10 - 7 * nt) * lt, Rt, zt)
          }
        }
      }(JSON.parse(jt), Yt);
      if (tt === ot.Leaderboard) return function(tt, jt, bt) {
        var dt;
        const qt = (0, It.m)(tt.opts, Tt),
          Kt = (0, It.g)(qt, bt),
          Wt = {
            top: (0, It.k)(qt, (0, It.o)(tt.top)),
            around: null !== (dt = tt.around) && void 0 !== dt ? dt : null,
            showPlayerText: jt.canSeePlayerWrittenText,
            localPlayerDbId: jt.localPlayerDbId
          };
        return {
          width: Kt.pixelWidth,
          height: Kt.pixelHeight,
          draw: tt => {
            const {
              a: jt,
              d: bt
            } = tt.getTransform();
            (0, It.c)(tt, Math.round(Kt.pixelWidth * jt), Math.round(Kt.pixelHeight * bt), Kt, qt, Wt)
          }
        }
      }(JSON.parse(jt), Yt, rt);
      throw new Error(`unknown text plane kind ${tt}`)
    }
    const Zt = 2 ** Math.floor(Math.log2(rt));

    function Pt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        dt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (tt.length < 2) return [0, 0];
        const Kt = (0, qt.d)(jt);
        if (!Kt) return [0, 0];
        const Wt = et();
        Wt !== Nt && (Nt = Wt, Ut());
        const [Dt] = tt, Qt = Bt.decode(tt.subarray(1));
        let Ct;
        Dt !== ot.Board && Dt !== ot.Leaderboard || !Yt.canSeePlayerWrittenText || Yt.glyphsShown(Qt), Kt.save();
        try {
          Ct = ht(Dt, Qt, Kt)
        } finally {
          Kt.restore()
        }
        if (null === Ct || !(Ct.width > 0 && Ct.height > 0)) return [0, 0];
        const Jt = Math.min(1, rt / Ct.width, rt / Ct.height),
          Vt = tt => dt ? function(tt) {
            const jt = 2 ** Math.ceil(Math.log2(tt));
            return Math.min(Zt, jt - tt > tt - jt / 2 ? jt / 2 : jt)
          }(tt) : Math.min(rt, Math.ceil(tt * Jt)),
          [pt, It] = [Vt(Ct.width), Vt(Ct.height)];
        ! function(tt, jt, bt, dt, qt) {
          const Kt = Math.max(tt.width, bt),
            Wt = Math.max(tt.height, dt),
            Dt = qt || Kt * Wt > Math.max(zt * bt * dt, lt),
            [Qt, Ct] = Dt ? [bt, dt] : [Kt, Wt];
          Qt === tt.width && Ct === tt.height ? jt.clearRect(0, 0, Qt, Ct) : (tt.width = Qt, tt.height = Ct)
        }(jt, Kt, pt, It, bt), Kt.save();
        try {
          const [tt, jt] = dt ? [pt / Ct.width, It / Ct.height] : [Jt, Jt];
          1 === tt && 1 === jt || Kt.scale(tt, jt), Ct.draw(Kt)
        } finally {
          Kt.restore()
        }
        return [pt, It]
      } catch (Kt) {
        ! function(tt, jt) {
          St < Rt && (St++, console.warn(`[bloxd-wasm-client] ${tt}`, jt))
        }("could not raster a text plane", Kt);
        try {
          jt.width = 1
        } catch {}
        return [0, 0]
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);