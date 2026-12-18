export const id = 132;
export const ids = [132, 303, 321];
export const modules = {
  41301: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => te,
      e: () => Ye
    });
    var Me = Ne(6318);
    let qe = null,
      ye = null;

    function Ye() {
      return ye ??= Ne.e(316).then((() => Ne(41117))).then((ee => {
        let {
          ITEM_SPRITES: Pe,
          ITEM_SPRITES_WITHOUT_FILE: Ne,
          ITEM_FILES_WITHOUT_SPRITE: ye
        } = ee;
        qe = function(ee, Pe, Ne) {
          const qe = new Set,
            ye = (0, Me.s)(Pe);
          let Ye = 0;
          for (const [Me, te] of ee.entries()) Me === ye[Ye] ? Ye++ : qe.add(te);
          if ("" !== Ne)
            for (const te of Ne.split(Me.o)) qe.add(te);
          return qe
        }(Pe.split(Me.o), Ne, ye)
      }), (ee => {
        throw ye = null, ee
      })), ye
    }

    function te(ee) {
      var Pe, Ne;
      return null !== (Pe = null === (Ne = qe) || void 0 === Ne ? void 0 : Ne.has(ee)) && void 0 !== Pe && Pe
    }
  },
  41220: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Se,
      h: () => We,
      k: () => ke,
      n: () => De
    });
    var Me = Ne(41225),
      qe = Ne(10578),
      ye = Ne(10673),
      Ye = Ne(41232),
      te = Ne(41238),
      le = Ne(41246),
      se = Ne(11007),
      Qe = Ne(11142),
      xe = Ne(41250),
      Re = Ne(11367),
      Le = Ne(10440),
      me = Ne(11607),
      he = Ne(41256),
      ue = Ne(41263),
      He = Ne(11639),
      Xe = Ne(41265),
      de = Ne(41273),
      Ve = Ne(459);
    const Fe = {
        redTeam: ye.h,
        blueTeam: ue.h,
        greenTeam: de.d,
        yellowTeam: He.e,
        cyanTeam: le.f,
        whiteTeam: Le.faPlus,
        pinkTeam: Qe.e,
        grayTeam: xe.e,
        blackTeam: he.c,
        orangeTeam: Xe.d,
        lilacTeam: Ye.e,
        purpleTeam: Re.f,
        magentaTeam: te.e,
        brownTeam: Me.g,
        limeTeam: qe.faBolt,
        lightGrayTeam: se.e,
        lightBlueTeam: me.d
      },
      Se = Object.fromEntries(Object.values(Fe).map((ee => [Ze(ee), ee])));

    function Ze(ee) {
      return `team-${ee.iconName}`
    }
    const je = new Map;
    for (const [Je, ve] of Object.entries(Fe)) {
      const ee = Ze(ve),
        Pe = Ve.x[Je];
      Pe && je.set(Pe.toLowerCase(), {
        icon: ee,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let Ke = !1;
    const ze = new Set;

    function We(ee) {
      if (ee !== Ke) {
        Ke = ee;
        for (const ee of ze) ee()
      }
    }

    function ke(ee) {
      var Pe;
      return "string" === typeof ee && Ke && null !== (Pe = je.get(ee.toLowerCase())) && void 0 !== Pe ? Pe : null
    }

    function De(ee) {
      return ze.add(ee), () => {
        ze.delete(ee)
      }
    }
  },
  41195: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => te,
      i: () => se,
      j: () => Re,
      k: () => xe,
      n: () => Le
    });
    var Me = Ne(11750),
      qe = Ne(9714),
      ye = Ne(41202),
      Ye = Ne(1886);

    function te(ee) {
      const [Pe, Ne, , , Me] = ee.icon;
      return {
        width: Pe,
        height: Ne,
        path: "string" === typeof Me ? Me : Me.join(" ")
      }
    }
    const le = new Map([
      ["trophy", te(Me.c)]
    ]);

    function se(ee) {
      var Pe;
      return null !== (Pe = le.get(ee)) && void 0 !== Pe ? Pe : null
    }
    const Qe = new Set(qe.e.filter((ee => ee !== ye.g)));

    function xe(ee, Pe) {
      return Qe.has(ee) && !Pe(ee)
    }

    function Re() {
      return void 0 !== (0, Ye.g)("brands") && void 0 !== (0, Ye.g)("solid")
    }

    function Le(ee) {
      const Pe = (0, Ye.c)(ee, (0, Ye.h)(ee));
      return Pe ? te(Pe) : null
    }
  },
  41280: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Qe,
      h: () => le,
      l: () => te,
      p: () => se
    });
    var Me = Ne(2653);
    let qe = null,
      ye = 0;
    const Ye = new Set;

    function te() {
      return qe
    }

    function le() {
      return ye
    }

    function se(ee) {
      qe = ee, ye++, (0, Me.b)();
      for (const Pe of Ye) Pe()
    }

    function Qe(ee) {
      Ye.add(ee)
    }
  },
  41297: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      h: () => te
    });
    var Me = Ne(41301);
    let qe = null,
      ye = null;

    function Ye() {
      return qe ??= Ne.e(89).then((() => Ne(45541))).catch((ee => {
        throw qe = null, ee
      })), qe
    }

    function te() {
      return ye ??= Promise.all([Ye(), (0, Me.e)()]).then((ee => {
        let [Pe] = ee;
        return Pe
      }), (ee => {
        throw ye = null, ee
      })), ye
    }
  },
  41211: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ke
    });
    var Me = Ne(7881),
      qe = Ne(1609),
      ye = Ne(738),
      Ye = Ne(2851),
      te = Ne(2849);
    const le = "#22283b",
      se = "#1a1e2d",
      Qe = 10,
      xe = 3,
      Re = 3;
    var Le = Ne(2714),
      me = Ne(41220),
      he = Ne(41192);
    const ue = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      He = 64,
      Xe = 69;

    function de(ee) {
      return "object" !== typeof ee || null === ee || Array.isArray(ee) ? void 0 : ee
    }
    const Ve = new Set(Me.b);

    function Fe(ee, Pe) {
      return "string" === typeof ee ? (0, he.p)(ee, Pe) : Pe
    }

    function Se(ee) {
      return Fe(ee.width, xe)
    }

    function Ze(ee, Pe) {
      var Ne;
      const Me = null !== (Ne = ee.applyTo) && void 0 !== Ne ? Ne : "both";
      return "both" === Me || Me === Pe
    }

    function je(ee) {
      const Pe = Se(ee);
      return "glow" === ee.style ? Pe * Re : Math.ceil(Pe / 2) + 1
    }

    function Ke(ee, Pe, Ne) {
      var Me, xe;
      const Ke = null !== (Me = de(ee.info)) && void 0 !== Me ? Me : {},
        ze = "string" === typeof ee.name ? ee.name : "",
        We = Ke.subtitle;
      if (Array.isArray(Ke.content) && 0 === Ke.content.length && !(Array.isArray(We) && We.length > 0)) return null;
      const ke = "number" === typeof ee.hideNameSeed ? ee.hideNameSeed : null,
        De = "" === ze || !0 === ee.mesh ? ze : (0, qe.d)(ze, !Ne.canSeeRealPlayerNames, ke);
      if (!De && !Ke.content) return null;
      const Je = "string" === typeof ee.colour ? ee.colour : "default",
        ve = Object.hasOwn(ye.u, Je) ? ye.u[Je] : void 0,
        pe = Ke.content ? (0, he.h)(Ke.content, he.d.DEFAULT_FONT_SIZE, Ne, ve) : [{
          kind: "text",
          text: De,
          size: he.d.DEFAULT_FONT_SIZE,
          colour: ve
        }],
        Ae = [],
        ne = "boolean" === typeof ee.player ? ee.player : Array.isArray(ee.ranks),
        Ue = ne ? (0, me.k)(Ke.backgroundColor) : null;
      Ue && Ae.push({
        kind: "rank",
        rank: Ue
      });
      for (const qe of Array.isArray(ee.ranks) ? ee.ranks : []) {
        const ee = (0, he.t)(qe);
        null !== ee && void 0 !== ee && ee.nameTag && ee.visible && Ae.push({
          kind: "rank",
          rank: ee
        })
      }
      Ae.push(...pe);
      const we = ne && "" !== ze ? Ne.socialBadge(ze) : null;
      null !== we && Ae.push({
        kind: "rank",
        rank: Le.h[we]
      }), "number" === typeof ee.sl && Ae.push({
        kind: "text",
        text: ` ${ee.sl}m`,
        size: he.d.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const Ee = We ? (0, he.h)(We, he.d.DEFAULT_SUBTITLE_FONT_SIZE, Ne) : null,
        Te = de(Ke.healthbar),
        oe = de(Ke.border),
        ge = Array.isArray(ee.effects) ? ee.effects.filter((ee => "string" === typeof ee && Ve.has(ee))) : [],
        Ge = "number" === typeof ee.health ? Math.max(0, Math.min(1, ee.health)) : null,
        re = (0, he.f)(Ae, Pe, Ne),
        Be = (0, he.f)(null !== Ee && void 0 !== Ee ? Ee : [], Pe, Ne),
        Ce = {
          width: he.d.EFFECT_ICON_SIZE * ge.length,
          height: ge.length > 0 ? he.d.EFFECT_ICON_SIZE : 0
        },
        fe = oe && Ze(oe, "nametag") ? je(oe) : 0,
        Ie = Fe(null === Te || void 0 === Te ? void 0 : Te.height, Qe),
        ie = oe && Ze(oe, "healthbar") ? je(oe) : 0,
        Oe = "never" === (null !== (xe = null === Te || void 0 === Te ? void 0 : Te.display) && void 0 !== xe ? xe : "onDamage") ? 0 : Ie + ie,
        ce = Math.max(Ce.height, fe),
        ae = Math.max(he.d.VERTICAL_PADDING, Oe, fe);
      let be = Math.max(re.width, Be.width, Ce.width);
      if (oe) {
        const ee = je(oe) + he.d.HORIZONTAL_PADDING / 2;
        be = Math.max(be, Math.max(re.width, Be.width) + he.d.HORIZONTAL_PADDING + 2 * ee)
      }
      const eP = re.height + Be.height + ce + ae,
        PP = re.width + he.d.HORIZONTAL_PADDING,
        NP = Be.width + he.d.HORIZONTAL_PADDING,
        MP = Math.max(PP, NP),
        qP = (be - MP) / 2,
        yP = Math.max(Ce.height, fe);
      return {
        width: be,
        height: eP,
        draw: ee => {
          const Pe = [],
            Me = {
              x: qP,
              y: yP,
              width: MP,
              height: re.height
            };
          if ((0, te.v)(ee, Ke.backgroundColor, Me, le), (0, he.n)(Ae, (be - PP) / 2 + he.d.HORIZONTAL_PADDING / 2, yP, re.height, ee, Ne, Pe), Ee) {
            const Me = yP + re.height,
              qe = {
                x: qP,
                y: Me,
                width: MP,
                height: Be.height
              };
            (0, te.v)(ee, Ke.subtitleBackgroundColor, qe, se), (0, he.n)(Ee, (be - NP) / 2 + he.d.HORIZONTAL_PADDING / 2, Me, Be.height, ee, Ne, Pe)
          }
          let qe = null;
          if (null !== Ge) {
            const Pe = eP - Ie - ie;
            null !== Te && void 0 !== Te && Te.backgroundColour && (ee.fillStyle = Te.backgroundColour, ee.fillRect(qP, Pe, MP, Ie)), ee.fillStyle = function(ee, Pe) {
              const Ne = null === ee || void 0 === ee ? void 0 : ee.foregroundColour;
              if ("string" === typeof Ne) return Ne;
              const Me = [...Array.isArray(Ne) && Ne.length > 0 ? Ne : ue].sort(((ee, Pe) => ee.healthFraction - Pe.healthFraction)),
                qe = Me.find((ee => Pe <= ee.healthFraction));
              return (null !== qe && void 0 !== qe ? qe : Me[Me.length - 1]).colour
            }(Te, Ge), ee.fillRect(qP, Pe, Math.round(MP * Ge), Ie), qe = {
              x: qP,
              y: Pe,
              width: MP,
              height: Ie
            }
          }
          if (oe) {
            const Pe = [];
            Ze(oe, "nametag") && Pe.push({
              x: qP,
              y: yP,
              width: MP,
              height: re.height + (Ee ? Be.height : 0)
            }), qe && Ze(oe, "healthbar") && Pe.push(qe), Pe.length > 0 && function(ee, Pe, Ne) {
              const Me = Se(Pe),
                qe = Me / 2,
                ye = ee => ee.width > 0 && ee.height > 0,
                le = Ne.map((ee => ({
                  x: ee.x + qe,
                  y: ee.y + qe,
                  width: ee.width - Me,
                  height: ee.height - Me
                }))).filter(ye);
              if (0 === le.length) return;
              const se = Pe => {
                const Ne = Pe.filter(ye);
                if (0 !== Ne.length) {
                  ee.beginPath();
                  for (const Pe of Ne) ee.rect(Pe.x, Pe.y, Pe.width, Pe.height);
                  ee.stroke()
                }
              };
              if (ee.save(), (0, te.A)(ee, "strokeStyle", (0, te.n)(ee, Pe.colour, (0, te.h)(le), "black"), "black"), ee.lineWidth = Me, ee.lineJoin = "round", "glow" === Pe.style) {
                var Qe;
                (0, te.A)(ee, "shadowColor", null !== (Qe = (0, Ye.f)(Pe.colour)) && void 0 !== Qe ? Qe : "black", "black"), ee.shadowBlur = Me * Re, se(le), se(le)
              } else if ("double" === Pe.style) {
                se(le);
                const ee = Me + 2;
                se(le.map((Pe => ({
                  x: Pe.x + ee,
                  y: Pe.y + ee,
                  width: Pe.width - 2 * ee,
                  height: Pe.height - 2 * ee
                }))))
              } else se(le);
              ee.restore()
            }(ee, oe, Pe)
          }(0, he.j)(Pe, ee);
          for (let ye = 0; ye < ge.length; ye++) {
            const Pe = Ne.effectImage(ge[ye]);
            Pe && (ee.imageSmoothingEnabled = !1, ee.drawImage(Pe, 5 + Xe * ye, 5, He, He))
          }
        }
      }
    }
  },
  41192: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => le,
      f: () => Fe,
      h: () => ue,
      j: () => je,
      m: () => Ze,
      n: () => Se,
      p: () => Re,
      t: () => me
    });
    var Me = Ne(738),
      qe = Ne(449),
      ye = Ne(2849),
      Ye = Ne(2844),
      te = Ne(41195);
    const le = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      se = 41;

    function Qe(ee) {
      return (0, ye.q)(ee.size, ee.face)
    }

    function xe(ee) {
      return "object" === typeof ee && null !== ee
    }

    function Re(ee, Pe) {
      const Ne = "number" === typeof ee ? ee : "string" === typeof ee ? Number(ee.replace("px", "")) : NaN;
      return Number.isFinite(Ne) && Ne > 0 ? Ne : Pe
    }

    function Le(ee) {
      return xe(ee) ? ee : void 0
    }

    function me(ee) {
      const Pe = "number" === typeof ee ? Me.y[ee] : ee;
      return "string" === typeof Pe && Object.hasOwn(Me.g, Pe) ? Me.g[Pe] : void 0
    }

    function he(ee, Pe) {
      return "string" === typeof ee ? ee : xe(ee) ? "string" === typeof ee.translationKey ? Pe.translate(ee.translationKey, ee.params).map((ee => "string" === typeof ee ? ee : ee.icon)).join("") : "string" === typeof ee.entityName ? Pe.shownPlayerName(ee.entityName) : "" : void 0 === ee || null === ee ? "" : String(ee)
    }

    function ue(ee, Pe, Ne, Me) {
      if (!Array.isArray(ee)) return [];
      const Ye = [];
      for (const He of ee) {
        var te, se, Qe, me, ue;
        if (xe(He) && "chatTag" in He) {
          Ye.push({
            kind: "rank",
            rank: He
          });
          continue
        }
        if (xe(He) && "icon" in He && !("mainRGB" in He)) {
          const ee = Le(He.style);
          Ye.push({
            kind: "icon",
            icon: String(He.icon),
            size: Re(null === ee || void 0 === ee ? void 0 : ee.fontSize, le.DEFAULT_FONT_SIZE),
            colour: (0, qe.Yb)(ee),
            opacity: (0, ye.j)(null === ee || void 0 === ee ? void 0 : ee.opacity)
          });
          continue
        }
        if (xe(He) && (0, qe.tb)(He)) {
          const ee = He;
          Ye.push({
            kind: "bar",
            bar: ee,
            ...(0, ye.w)(ee, Pe)
          });
          continue
        }
        let ee, Xe;
        xe(He) && (0, qe.qb)(He) ? (ee = Ne.keyBindingText(String(He.action)), Xe = Le(He.style)) : xe(He) && "str" in He ? (ee = He.str, Xe = Le(He.style)) : (ee = He, Xe = xe(He) && "entityName" in He ? {
          color: (0, qe.Yb)(Le(He.style))
        } : void 0);
        const de = Re(null === (te = Xe) || void 0 === te ? void 0 : te.fontSize, Pe),
          Ve = null !== (se = (0, qe.Yb)(Xe)) && void 0 !== se ? se : Me,
          Fe = {
            fontWeight: null === (Qe = Xe) || void 0 === Qe ? void 0 : Qe.fontWeight,
            fontStyle: null === (me = Xe) || void 0 === me ? void 0 : me.fontStyle
          },
          Se = (0, ye.j)(null === (ue = Xe) || void 0 === ue ? void 0 : ue.opacity);
        if (xe(ee) && "string" === typeof ee.translationKey) {
          const Pe = Ne.translate(ee.translationKey, ee.params);
          if (Pe.some((ee => "string" !== typeof ee))) {
            for (const ee of Pe) Ye.push("string" === typeof ee ? {
              kind: "text",
              text: ee,
              size: de,
              colour: Ve,
              face: Fe,
              opacity: Se
            } : {
              kind: "icon",
              icon: ee.icon,
              size: de,
              opacity: Se
            });
            continue
          }
        }
        Ye.push({
          kind: "text",
          text: he(ee, Ne),
          size: de,
          colour: Ve,
          face: Fe,
          opacity: Se
        })
      }
      return Ye
    }

    function He(ee) {
      return void 0 !== ee && "rank" !== ee.kind
    }

    function Xe(ee, Pe) {
      const Ne = He(ee),
        Me = He(Pe);
      return void 0 === ee && !Me || !Ne && void 0 === Pe ? 0 : Ne !== Me ? .5 * le.HORIZONTAL_PADDING : 0
    }

    function de(ee) {
      return "bar" === ee.kind ? ee.height : "rank" === ee.kind ? le.DEFAULT_FONT_SIZE : ee.size
    }

    function Ve(ee, Pe, Ne) {
      return "icon" === ee.kind ? ee.size : "bar" === ee.kind ? ee.width : "rank" === ee.kind ? ee.rank.icon === Me.k ? Ye.e + le.HORIZONTAL_PADDING : function(ee, Pe) {
        const Ne = Pe.rankIcon(ee.rank.icon);
        return Ne ? se * (Ne.width / Ne.height) : se
      }(ee, Ne) + le.HORIZONTAL_PADDING : (Ne.glyphsShown(ee.text), Pe.font = Qe(ee), Pe.measureText(ee.text).width)
    }

    function Fe(ee, Pe, Ne) {
      if (0 === ee.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let Me = 0;
      for (const Ye of ee) Me = Math.max(Me, de(Ye));
      const qe = [];
      let ye = Xe(void 0, ee[0]);
      for (let Ye = 0; Ye < ee.length; Ye++) {
        const Me = ye;
        ye += Ve(ee[Ye], Pe, Ne), ye += Xe(ee[Ye], ee[Ye + 1]), qe.push({
          x: Me,
          width: ye - Me
        })
      }
      return {
        width: ye,
        height: Me + le.VERTICAL_PADDING,
        sizes: qe
      }
    }

    function Se(ee, Pe, Ne, Me, qe, ye, Ye) {
      Pe += Xe(void 0, ee[0]);
      for (let te = 0; te < ee.length; te++) {
        const le = Ze(ee[te], Pe, Ne, Me, qe, ye, Ye);
        Pe += 0 === le ? 0 : le + Xe(ee[te], ee[te + 1])
      }
    }

    function Ze(ee, Pe, Ne, qe, xe, Re, Le, me) {
      var he;
      if ("icon" === ee.kind) {
        var ue;
        const Me = Ne + le.VERTICAL_PADDING / 2,
          qe = null !== (ue = ee.opacity) && void 0 !== ue ? ue : 1,
          ye = (0, te.i)(ee.icon);
        var He;
        if (ye) return Ke(ye, Pe, Me, ee.size, null !== (He = ee.colour) && void 0 !== He ? He : "white", qe, xe), ee.size;
        if ((0, te.k)(ee.icon, Re.isItemName)) {
          const Ne = Re.rankIcon(ee.icon);
          var Xe;
          if (Ne) Ke(Ne, Pe, Me, ee.size, null !== (Xe = ee.colour) && void 0 !== Xe ? Xe : "white", qe, xe);
          return ee.size
        }
        const Ye = Re.iconImage(ee.icon);
        return Ye && Le.push({
          image: Ye,
          x: Pe,
          y: Me,
          size: ee.size,
          opacity: qe
        }), ee.size
      }
      if ("bar" === ee.kind) return (0, ye.u)(xe, ee.bar, {
        x: Pe,
        y: Ne + (qe - ee.height) / 2,
        width: ee.width,
        height: ee.height
      }), ee.width;
      if ("rank" === ee.kind) {
        const ye = null !== me && void 0 !== me ? me : Ve(ee, xe, Re);
        return function(ee, Pe, Ne, qe, ye, te, le) {
          var Qe, xe;
          const {
            rank: Re
          } = ee;
          if (Re.icon === Me.k) return void(0, Ye.i)(te, Pe, Ne, qe, ye, ((ee, Pe, Ne, Me, qe, ye) => {
            ze(te, ee, Pe, Ne, Me, qe, ye)
          }));
          te.fillStyle = Re.mainRGB, te.fillRect(Pe, Ne, qe, ye);
          const Le = le.rankIcon(Re.icon);
          if (!Le) return;
          const me = se / Le.height,
            he = Pe + (qe - Le.width * me) / 2,
            ue = Ne + (ye - se) / 2;
          ze(te, new Path2D(Le.path), he, ue, me, (null === (Qe = Re.nameTag) || void 0 === Qe ? void 0 : Qe.iconRGB) || "white", (null === (xe = Re.nameTag) || void 0 === xe ? void 0 : xe.iconShadowRGB) || "black")
        }(ee, Pe, Ne, ye, qe, xe, Re), ye
      }
      if (0 === ee.text.length) return 0;
      const de = Qe(ee);
      xe.font = de;
      const Fe = null !== me && void 0 !== me ? me : xe.measureText(ee.text).width;
      return (0, ye.D)(xe, null !== (he = ee.opacity) && void 0 !== he ? he : 1, (() => {
        var Me;
        ! function(ee, Pe, Ne, Me, qe, ye) {
          const Ye = le.TEXT_SHADOW_WIDTH;
          ye.font = Me, ye.fillStyle = "black";
          for (const te of [-1, 1])
            for (const Me of [-1, 1]) ye.fillText(ee, Pe + Ye * te, Ne + Ye * Me);
          ye.fillStyle = qe, ye.fillText(ee, Pe, Ne)
        }(ee.text, Pe, Ne + qe - le.VERTICAL_PADDING + 5, de, null !== (Me = ee.colour) && void 0 !== Me ? Me : "white", xe)
      })), Fe
    }

    function je(ee, Pe) {
      for (const {
          image: Ne,
          x: Me,
          y: qe,
          size: Ye,
          opacity: te
        }
        of ee) Pe.imageSmoothingEnabled = !1, (0, ye.D)(Pe, te, (() => {
        Pe.drawImage(Ne, Me, qe, Ye, Ye)
      }))
    }

    function Ke(ee, Pe, Ne, Me, qe, Ye, te) {
      const le = Me / Math.max(ee.width, ee.height);
      (0, ye.D)(te, Ye, (() => {
        ze(te, new Path2D(ee.path), Pe + (Me - ee.width * le) / 2, Ne + (Me - ee.height * le) / 2, le, qe, "black")
      }))
    }

    function ze(ee, Pe, Ne, Me, qe, ye, Ye) {
      const te = le.TEXT_SHADOW_WIDTH;
      for (const le of [-1, 1])
        for (const ye of [-1, 1]) We(ee, Pe, Ne + te * le, Me + te * ye, qe, Ye);
      We(ee, Pe, Ne, Me, qe, ye)
    }

    function We(ee, Pe, Ne, Me, qe, ye) {
      ee.save(), ee.translate(Ne, Me), ee.scale(qe, qe), ee.fillStyle = ye, ee.fill(Pe), ee.restore()
    }
  },
  41278: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => PP,
      f: () => tP,
      h: () => Oe,
      k: () => ae,
      l: () => be,
      o: () => eP,
      p: () => QP,
      q: () => ce,
      r: () => Ie
    });
    var Me = Ne(7881),
      qe = Ne(9722),
      ye = Ne(38923),
      Ye = Ne(6316),
      te = Ne(6314),
      le = Ne(1886),
      se = Ne(41183),
      Qe = Ne(99),
      xe = Ne(1600),
      Re = Ne(41220),
      Le = Ne(41280),
      me = Ne(459),
      he = Ne(41282);
    const ue = "Jetbrains Mono",
      He = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      Xe = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function de(ee) {
      return ee.split(",").map((ee => {
        const [Pe, Ne = Pe] = ee.slice(2).split("-");
        return [parseInt(Pe, 16), parseInt(Ne, 16)]
      }))
    }
    const Ve = {
        latin: de(He),
        rest: de(Xe)
      },
      Fe = new RegExp(`[${Ve.rest.map((ee=>{let[Pe,Ne]=ee;return`\\u{${Pe.toString(16)}}-\\u{${Ne.toString(16)}}`})).join("")}]`, "u");

    function Se(ee) {
      return Pe => {
        console.warn(`[bloxd-wasm-client] the text font's ${ee} file did not load`, Pe)
      }
    }
    const Ze = ["latin", "rest"];
    const je = new Set,
      Ke = new Set;
    let ze = !1;
    var We = Ne(41297),
      ke = Ne(12094),
      De = Ne(11457),
      Je = Ne(11619),
      ve = Ne(11778),
      pe = Ne(11915),
      Ae = Ne(11925),
      ne = Ne(11947),
      Ue = Ne(41195);
    const we = {
        youtube: ke.g,
        "person-military-pointing": De.e,
        sparkle: Je.h,
        user: ve.e,
        wifi: pe.faWifi,
        wrench: Ae.e,
        zap: ne.g,
        ...Re.e
      },
      Ee = new Map(Object.entries(we).map((ee => {
        let [Pe, Ne] = ee;
        return [Pe, (0, Ue.e)(Ne)]
      })));
    let Te = !1;
    const oe = new Set;
    const ge = 397,
      Ge = 1,
      re = {
        translate: ee => [ee],
        keyBindingText: ee => ee,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let Be = null,
      Ce = 0,
      fe = "none";

    function Ie() {
      return Ce
    }
    const ie = new Set;

    function Oe(ee) {
      return ie.add(ee), () => {
        ie.delete(ee)
      }
    }

    function ce() {
      Ce++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (je.clear(), Ke.clear(), ze = !1, fe = "all") : "none" === fe && (fe = "notBoards");
      for (const ee of ie) ee()
    }(0, Re.n)((() => {
      ce(!1)
    })), (0, le.q)((() => {
      (function() {
        const ee = Te;
        return Te = !1, ee
      })() && ce(!1)
    }));
    const ae = new class {
      constructor(ee) {
        this.loaded = ee, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(ue, `url(${(0,he.e)()}) format("woff2")`, {
            unicodeRange: He
          }).load().then((ee => {
            document.fonts.add(ee), this.land("latin")
          }), Se("Latin"));
          const ee = new FontFace(ue, `url(${(0,he.f)()}) format("woff2")`, {
            unicodeRange: Xe,
            display: "swap"
          });
          document.fonts.add(ee), ee.loaded.then((() => {
            this.land("rest")
          }), Se("rest")), this.rest = ee, this.restWanted && ee.load()
        }
        return this.latin
      }
      land(ee) {
        this.landed.add(ee), this.loaded(ee)
      }
      drawsWithout(ee, Pe) {
        return !this.landed.has(ee) && ("latin" === ee || Fe.test(Pe) || Pe.includes("\\u"))
      }
      loadRest() {
        var ee;
        this.restWanted || (this.restWanted = !0, null === (ee = this.rest) || void 0 === ee || ee.load())
      }
      async untilLoadedFor(ee) {
        await this.load(), this.loadFor(ee), await document.fonts.load(`16px '${ue}'`, ee).catch((Pe => {
          console.warn("[bloxd-wasm-client] the text font did not load for", ee, Pe)
        }))
      }
      loadFor(ee) {
        !this.restWanted && Fe.test(ee) && this.loadRest()
      }
    }((ee => {
      ce(function(ee) {
        return je.has(ee)
      }(ee))
    }));

    function be(ee) {
      Object.assign(re, ee), re.loadsFontRest && ae.loadRest(), ce(!1)
    }

    function eP(ee) {
      if (ee === Be) return;
      const Pe = Be;
      Be = ee,
        function(ee) {
          if (ze) return !0;
          const Pe = ee.flatMap((ee => null === ee ? [] : [(0, me.gc)(ee)]));
          for (const Ne of Ke)
            for (const ee of Pe)
              if (Ne.includes(ee)) return !0;
          return !1
        }([Pe, ee]) && ce()
    }

    function PP(ee) {
      if ("none" === fe || null === ee) return;
      ee(ge, "all" === fe ? 0 : Ge, new Uint8Array(0)) && (fe = "none")
    }
    const NP = new Map,
      MP = new Map;

    function qP(ee, Pe, Ne) {
      var Me;
      const qe = Ne ? `${ee}#${Ne.join(",")}` : ee,
        ye = NP.get(qe);
      if (ye) return ye.image;
      const Ye = {
        image: null !== (Me = MP.get(qe)) && void 0 !== Me ? Me : null
      };
      return NP.set(qe, Ye), Pe().then((async ee => {
        if (null === ee) return null;
        const Pe = new Image;
        Pe.crossOrigin = "anonymous", Pe.src = ee, await Pe.decode();
        const Me = await createImageBitmap(Pe);
        if (!Ne) return Me;
        try {
          return function(ee, Pe) {
            let [Ne, Me, qe] = Pe;
            const ye = (0, se.h)(ee.width, ee.height),
              {
                canvas: Ye
              } = ye;
            return ye.drawImage(ee, 0, 0), ye.globalCompositeOperation = "multiply", ye.fillStyle = `rgb(${Ne}, ${Me}, ${qe})`, ye.fillRect(0, 0, Ye.width, Ye.height), ye.globalCompositeOperation = "destination-in", ye.drawImage(ee, 0, 0), Ye
          }(Me, Ne)
        } finally {
          Me.close()
        }
      })).then((ee => {
        NP.get(qe) === Ye && MP.delete(qe), ee !== Ye.image && (Ye.image = ee, ce(!1))
      }), (Pe => {
        console.warn(`[bloxd-wasm-client] text icon ${ee} did not load`, Pe), NP.get(qe) === Ye && (NP.delete(qe), MP.delete(qe), null !== Ye.image && ce(!1))
      })), Ye.image
    }(0, Le.e)((() => {
      MP.clear();
      for (const [ee, {
          image: Pe
        }] of NP) null !== Pe && MP.set(ee, Pe);
      NP.clear(), ce(!1)
    }));
    const yP = new Set(Me.b),
      YP = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function tP() {
      (0, We.h)().catch((() => {}))
    }

    function lP(ee) {
      return yP.has(ee) ? qP(`icon:${ee}`, (async () => {
        var Pe, Ne;
        return null !== (Pe = null === (Ne = (0, Le.l)()) || void 0 === Ne ? void 0 : Ne.textureUrl(ee)) && void 0 !== Pe ? Pe : (await (0, We.d)()).ingameIconUrl(ee)
      })) : null
    }
    let sP = "unasked";
    const QP = {
      get canSeeRealPlayerNames() {
        return Qe.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return Qe.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return Be
      },
      shownPlayerName: ee => (0, xe.g)(ee, re.hiddenNames),
      translate: (ee, Pe) => {
        const Ne = "object" === typeof Pe && null !== Pe ? Pe : void 0;
        return re.translate(ee, (0, xe.i)(Ne, re.hiddenNames))
      },
      keyBindingText: ee => re.keyBindingText(ee),
      socialBadge: ee => re.socialBadge(ee, re.hiddenNames),
      iconImage: function(ee) {
        if (yP.has(ee)) return lP(ee);
        if ("unasked" === sP && (sP = "loading", (0, te.d)().then((() => {
            sP = "in", ce(!1)
          }), (ee => {
            sP = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", ee)
          }))), "in" !== sP) return null;
        const Pe = (0, Ye.c)(ee),
          Ne = void 0 === Pe ? void 0 : (0, ye.itemTypeNameOf)(Pe);
        if ("Gun" === Ne) return null;
        const Me = (0, te.b)(ee),
          le = void 0 !== Ne && YP.has(Ne);
        if (le && void 0 === Me) return null;
        const se = void 0 !== Pe && "GrayscaleArmour" === (0, ye.itemTypeOf)(Pe) || Object.hasOwn(qe.c, ee),
          Qe = null !== Me && void 0 !== Me ? Me : ee;
        return qP(le ? `block:${Qe}` : `item:${Qe}`, (async () => {
          var ee, Pe;
          const Ne = (0, Le.l)(),
            Me = await (0, We.h)();
          return null !== (ee = null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.textureUrl(Qe)) && void 0 !== Pe ? Pe : Me.itemSpriteUrl(Qe)) && void 0 !== ee ? ee : le ? null : Me.notFoundUrl()
        }), se ? (0, qe.g)(ee) : void 0)
      },
      effectImage: lP,
      rankIcon: function(ee) {
        const Pe = Ee.get(ee);
        if (Pe) return Pe;
        const Ne = (0, Ue.n)(ee);
        return Ne ? (Ee.set(ee, Ne), Ne) : ((0, Ue.j)() ? oe.has(ee) || (oe.add(ee), console.warn(`[bloxd-wasm-client] unknown rank icon "${ee}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : Te = !0, null)
      },
      isItemName: ee => void 0 !== (0, Ye.c)(ee),
      glyphsShown: ee => {
        ae.loadFor(ee)
      },
      boardDrawn: (ee, Pe) => {
        ! function(ee, Pe, Ne) {
          for (const Me of Ze) Ne.drawsWithout(Me, ee) && je.add(Me);
          !Pe || ze || Ke.has(ee) || (Ke.add(ee), Ke.size > 64 && (Ke.clear(), ze = !0))
        }(ee, Pe, ae)
      }
    }
  },
  41282: (ee, Pe, Ne) => {
    function Me() {
      return Ne(41290)
    }

    function qe() {
      return Ne(41292)
    }

    function ye(ee) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ee)
    }
    Ne.d(Pe, {
      b: () => ye,
      e: () => Me,
      f: () => qe
    })
  },
  9722: (ee, Pe, Ne) => {
    function Me(ee) {
      let Pe = ye[ee];
      const Ne = ee.split(" ");
      if (Ne.splice(Ne.length - 2, 2), Ne.length > 0) {
        const ee = Ne.join(" "),
          Me = qe[ee];
        Me && (Pe = Me)
      }
      return Pe
    }
    Ne.d(Pe, {
      c: () => ye,
      g: () => Me
    });
    const qe = {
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
      ye = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  41202: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe,
      g: () => he,
      k: () => me,
      n: () => xe
    });
    var Me = Ne(39051);
    const qe = !1,
      ye = 12e3,
      Ye = 101,
      te = Me.c,
      le = (() => {
        const ee = (ye / 1e3) ** (1 / (Ye - 2)),
          Pe = 1e3 / te,
          Ne = [0, 0];
        for (let Me = 2; Me <= Ye; Me++) Ne.push(Ne[Me - 1] + Math.round(Pe * ee ** (Me - 2)) * te);
        return Ne
      })();

    function se(ee) {
      return ee < Ye ? le[ee + 1] - le[ee] : ye
    }

    function Qe(ee) {
      return ee <= Ye ? le[Math.max(ee, 1)] : le[Ye] + (ee - Ye) * ye
    }

    function xe(ee) {
      let Pe;
      if (ee >= le[Ye]) Pe = Ye + Math.floor((ee - le[Ye]) / ye);
      else
        for (Pe = 1; le[Pe + 1] <= ee;) Pe++;
      return {
        level: Pe,
        xpIntoLevel: ee - Qe(Pe),
        xpForNextLevel: se(Pe)
      }
    }
    const Re = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Le = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function me(ee) {
      return Le[function(ee) {
        var Pe;
        return (null !== (Pe = Re.findLast((Pe => {
          let [, Ne] = Pe;
          return ee >= Ne
        }))) && void 0 !== Pe ? Pe : Re[0])[0]
      }(ee)]
    }
    const he = "trophy"
  },
  9714: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me,
      h: () => qe
    });
    const Me = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      qe = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wifi", "wrench", "x", "xmark"]
  },
  39051: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Me
    });
    const Me = 10
  },
  7881: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Me
    });
    const Me = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  },
  41290: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  41292: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);