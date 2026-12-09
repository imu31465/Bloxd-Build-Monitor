export const id = 274;
export const ids = [274];
export const modules = {
  39581: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ne,
      i: () => Re
    });
    var le = je(5431);
    let Me = null,
      ae = null;

    function Re() {
      return ae ??= je.e(271).then((() => je(39398))).then((ee => {
        let {
          ITEM_SPRITES: Qe,
          ITEM_SPRITES_WITHOUT_FILE: je,
          ITEM_FILES_WITHOUT_SPRITE: ae
        } = ee;
        Me = function(ee, Qe, je) {
          const Me = new Set,
            ae = (0, le.x)(Qe);
          let Re = 0;
          for (const [le, ne] of ee.entries()) le === ae[Re] ? Re++ : Me.add(ne);
          if ("" !== je)
            for (const ne of je.split(le.t)) Me.add(ne);
          return Me
        }(Qe.split(le.t), je, ae)
      }), (ee => {
        throw ae = null, ee
      })), ae
    }

    function ne(ee) {
      var Qe, je;
      return null !== (Qe = null === (je = Me) || void 0 === je ? void 0 : je.has(ee)) && void 0 !== Qe && Qe
    }
  },
  39464: (ee, Qe, je) => {
    function le(ee, Qe, je) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ee, Qe).getContext("2d", je);
      const le = document.createElement("canvas");
      return le.width = ee, le.height = Qe, le.getContext("2d", je)
    }

    function Me(ee, Qe) {
      return ee.getContext("2d", Qe)
    }
    je.d(Qe, {
      e: () => Me,
      f: () => le
    })
  },
  39493: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Se,
      e: () => te,
      h: () => Be,
      j: () => ze
    });
    var le = je(39497),
      Me = je(8970),
      ae = je(9058),
      Re = je(39500),
      ne = je(39502),
      Ye = je(39509),
      re = je(9418),
      oe = je(9553),
      Ke = je(39512),
      ie = je(9791),
      Ae = je(8828),
      we = je(10038),
      fe = je(39515),
      Ne = je(39520),
      Pe = je(10059),
      me = je(39524),
      pe = je(39533),
      ce = je(450);
    const ve = {
        redTeam: ae.g,
        blueTeam: Ne.c,
        greenTeam: pe.g,
        yellowTeam: Pe.f,
        cyanTeam: Ye.d,
        whiteTeam: Ae.faPlus,
        pinkTeam: oe.g,
        grayTeam: Ke.e,
        blackTeam: fe.h,
        orangeTeam: me.f,
        lilacTeam: Re.c,
        purpleTeam: ie.e,
        magentaTeam: ne.e,
        brownTeam: le.g,
        limeTeam: Me.faBolt,
        lightGrayTeam: re.i,
        lightBlueTeam: we.c
      },
      Se = Object.fromEntries(Object.values(ve).map((ee => [he(ee), ee])));

    function he(ee) {
      return `team-${ee.iconName}`
    }
    const Ge = new Map;
    for (const [Le, Te] of Object.entries(ve)) {
      const ee = he(Te),
        Qe = ce.K[Le];
      Qe && Ge.set(Qe.toLowerCase(), {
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
    let Fe = !1;
    const ge = new Set;

    function te(ee) {
      if (ee !== Fe) {
        Fe = ee;
        for (const ee of ge) ee()
      }
    }

    function Be(ee) {
      var Qe;
      return "string" === typeof ee && Fe && null !== (Qe = Ge.get(ee.toLowerCase())) && void 0 !== Qe ? Qe : null
    }

    function ze(ee) {
      return ge.add(ee), () => {
        ge.delete(ee)
      }
    }
  },
  39483: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      h: () => Re
    });
    var le = je(10142);

    function Me(ee) {
      const [Qe, je, , , le] = ee.icon;
      return {
        width: Qe,
        height: je,
        path: "string" === typeof le ? le : le.join(" ")
      }
    }
    const ae = new Map([
      ["trophy", Me(le.e)]
    ]);

    function Re(ee) {
      var Qe;
      return null !== (Qe = ae.get(ee)) && void 0 !== Qe ? Qe : null
    }
  },
  39559: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => oe,
      d: () => Ye,
      f: () => ne,
      j: () => re
    });
    var le = je(2393);
    let Me = null,
      ae = 0;
    const Re = new Set;

    function ne() {
      return Me
    }

    function Ye() {
      return ae
    }

    function re(ee) {
      Me = ee, ae++, (0, le.e)();
      for (const Qe of Re) Qe()
    }

    function oe(ee) {
      Re.add(ee)
    }
  },
  39577: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re,
      f: () => ne
    });
    var le = je(39581);
    let Me = null,
      ae = null;

    function Re() {
      return Me ??= je.e(83).then((() => je(45605))).catch((ee => {
        throw Me = null, ee
      })), Me
    }

    function ne() {
      return ae ??= Promise.all([Re(), (0, le.i)()]).then((ee => {
        let [Qe] = ee;
        return Qe
      }), (ee => {
        throw ae = null, ee
      })), ae
    }
  },
  39491: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ve
    });
    var le = je(6085),
      Me = je(1491),
      ae = je(706),
      Re = je(2447),
      ne = je(39493),
      Ye = je(39475);
    const re = 10,
      oe = 3,
      Ke = 3,
      ie = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      Ae = 64,
      we = 69;

    function fe(ee) {
      return "object" !== typeof ee || null === ee || Array.isArray(ee) ? void 0 : ee
    }
    const Ne = new Set(le.e);

    function Pe(ee, Qe) {
      return "string" === typeof ee ? (0, Ye.o)(ee, Qe) : Qe
    }

    function me(ee) {
      return Pe(ee.width, oe)
    }

    function pe(ee, Qe) {
      var je;
      const le = null !== (je = ee.applyTo) && void 0 !== je ? je : "both";
      return "both" === le || le === Qe
    }

    function ce(ee) {
      const Qe = me(ee);
      return "glow" === ee.style ? Qe * Ke : Math.ceil(Qe / 2) + 1
    }

    function ve(ee, Qe, je) {
      var le, oe;
      const ve = null !== (le = fe(ee.info)) && void 0 !== le ? le : {},
        Se = "string" === typeof ee.name ? ee.name : "",
        he = ve.subtitle;
      if (Array.isArray(ve.content) && 0 === ve.content.length && !(Array.isArray(he) && he.length > 0)) return null;
      const Ge = "number" === typeof ee.hideNameSeed ? ee.hideNameSeed : null,
        Fe = "" === Se || !0 === ee.mesh ? Se : (0, Me.e)(Se, !je.canSeeRealPlayerNames, Ge);
      if (!Fe && !ve.content) return null;
      const ge = "string" === typeof ee.colour ? ee.colour : "default",
        te = Object.hasOwn(ae.r, ge) ? ae.r[ge] : void 0,
        Be = ve.content ? (0, Ye.i)(ve.content, Ye.c.DEFAULT_FONT_SIZE, je, te) : [{
          kind: "text",
          text: Fe,
          size: Ye.c.DEFAULT_FONT_SIZE,
          colour: te
        }],
        ze = [],
        Le = "boolean" === typeof ee.player ? ee.player : Array.isArray(ee.ranks),
        Te = Le ? (0, ne.h)(ve.backgroundColor) : null;
      Te && ze.push({
        kind: "rank",
        rank: Te
      });
      for (const Me of Array.isArray(ee.ranks) ? ee.ranks : []) {
        const ee = (0, Ye.q)(Me);
        null !== ee && void 0 !== ee && ee.nameTag && ee.visible && ze.push({
          kind: "rank",
          rank: ee
        })
      }
      ze.push(...Be);
      const Ue = Le && "" !== Se ? je.socialBadge(Se) : null;
      null !== Ue && ze.push({
        kind: "rank",
        rank: Re.f[Ue]
      }), "number" === typeof ee.gR && ze.push({
        kind: "text",
        text: ` ${ee.gR}m`,
        size: Ye.c.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const qe = he ? (0, Ye.i)(he, Ye.c.DEFAULT_SUBTITLE_FONT_SIZE, je) : null,
        Je = "string" === typeof ve.backgroundColor ? ve.backgroundColor : "#22283b",
        We = "string" === typeof ve.subtitleBackgroundColor ? ve.subtitleBackgroundColor : "#1a1e2d",
        Ce = fe(ve.healthbar),
        ye = fe(ve.border),
        Ie = Array.isArray(ee.effects) ? ee.effects.filter((ee => "string" === typeof ee && Ne.has(ee))) : [],
        He = "number" === typeof ee.health ? Math.max(0, Math.min(1, ee.health)) : null,
        se = (0, Ye.f)(ze, Qe, je),
        be = (0, Ye.f)(null !== qe && void 0 !== qe ? qe : [], Qe, je),
        de = {
          width: Ye.c.EFFECT_ICON_SIZE * Ie.length,
          height: Ie.length > 0 ? Ye.c.EFFECT_ICON_SIZE : 0
        },
        ke = ye && pe(ye, "nametag") ? ce(ye) : 0,
        Oe = Pe(null === Ce || void 0 === Ce ? void 0 : Ce.height, re),
        Xe = ye && pe(ye, "healthbar") ? ce(ye) : 0,
        xe = "never" === (null !== (oe = null === Ce || void 0 === Ce ? void 0 : Ce.display) && void 0 !== oe ? oe : "onDamage") ? 0 : Oe + Xe,
        Ee = Math.max(de.height, ke),
        Ve = Math.max(Ye.c.VERTICAL_PADDING, xe, ke);
      let ue = Math.max(se.width, be.width, de.width);
      if (ye) {
        const ee = ce(ye) + Ye.c.HORIZONTAL_PADDING / 2;
        ue = Math.max(ue, Math.max(se.width, be.width) + Ye.c.HORIZONTAL_PADDING + 2 * ee)
      }
      const Ze = se.height + be.height + Ee + Ve,
        De = se.width + Ye.c.HORIZONTAL_PADDING,
        eQ = be.width + Ye.c.HORIZONTAL_PADDING,
        QQ = Math.max(De, eQ),
        jQ = (ue - QQ) / 2,
        lQ = Math.max(de.height, ke);
      return {
        width: ue,
        height: Ze,
        draw: ee => {
          const Qe = [];
          if (ee.fillStyle = Je, ee.fillRect(jQ, lQ, QQ, se.height), (0, Ye.n)(ze, (ue - De) / 2 + Ye.c.HORIZONTAL_PADDING / 2, lQ, se.height, ee, je, Qe), qe) {
            const le = lQ + se.height;
            ee.fillStyle = We, ee.fillRect(jQ, le, QQ, be.height), (0, Ye.n)(qe, (ue - eQ) / 2 + Ye.c.HORIZONTAL_PADDING / 2, le, be.height, ee, je, Qe)
          }
          let le = null;
          if (null !== He) {
            const Qe = Ze - Oe - Xe;
            null !== Ce && void 0 !== Ce && Ce.backgroundColour && (ee.fillStyle = Ce.backgroundColour, ee.fillRect(jQ, Qe, QQ, Oe)), ee.fillStyle = function(ee, Qe) {
              const je = null === ee || void 0 === ee ? void 0 : ee.foregroundColour;
              if ("string" === typeof je) return je;
              const le = [...Array.isArray(je) && je.length > 0 ? je : ie].sort(((ee, Qe) => ee.healthFraction - Qe.healthFraction)),
                Me = le.find((ee => Qe <= ee.healthFraction));
              return (null !== Me && void 0 !== Me ? Me : le[le.length - 1]).colour
            }(Ce, He), ee.fillRect(jQ, Qe, Math.round(QQ * He), Oe), le = {
              x: jQ,
              y: Qe,
              width: QQ,
              height: Oe
            }
          }
          if (ye) {
            const Qe = [];
            pe(ye, "nametag") && Qe.push({
              x: jQ,
              y: lQ,
              width: QQ,
              height: se.height + (qe ? be.height : 0)
            }), le && pe(ye, "healthbar") && Qe.push(le), Qe.length > 0 && function(ee, Qe, je) {
              const le = me(Qe),
                Me = le / 2,
                ae = ee => ee.width > 0 && ee.height > 0,
                Re = je.map((ee => ({
                  x: ee.x + Me,
                  y: ee.y + Me,
                  width: ee.width - le,
                  height: ee.height - le
                }))).filter(ae);
              if (0 === Re.length) return;
              const ne = Qe => {
                const je = Qe.filter(ae);
                if (0 !== je.length) {
                  ee.beginPath();
                  for (const Qe of je) ee.rect(Qe.x, Qe.y, Qe.width, Qe.height);
                  ee.stroke()
                }
              };
              if (ee.save(), ee.strokeStyle = Qe.colour, ee.lineWidth = le, ee.lineJoin = "round", "glow" === Qe.style) ee.shadowColor = Qe.colour, ee.shadowBlur = le * Ke, ne(Re), ne(Re);
              else if ("double" === Qe.style) {
                ne(Re);
                const ee = le + 2;
                ne(Re.map((Qe => ({
                  x: Qe.x + ee,
                  y: Qe.y + ee,
                  width: Qe.width - 2 * ee,
                  height: Qe.height - 2 * ee
                }))))
              } else ne(Re);
              ee.restore()
            }(ee, ye, Qe)
          }(0, Ye.k)(Qe, ee);
          for (let Me = 0; Me < Ie.length; Me++) {
            const Qe = je.effectImage(Ie[Me]);
            Qe && (ee.imageSmoothingEnabled = !1, ee.drawImage(Qe, 5 + we * Me, 5, Ae, Ae))
          }
        }
      }
    }
  },
  39475: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne,
      f: () => ce,
      i: () => fe,
      k: () => he,
      m: () => Se,
      n: () => ve,
      o: () => Ke,
      q: () => Ae
    });
    var le = je(706),
      Me = je(439),
      ae = je(2545),
      Re = je(39483);
    const ne = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      Ye = 41;

    function re(ee) {
      return `bolder ${ee}px 'Jetbrains Mono'`
    }

    function oe(ee) {
      return "object" === typeof ee && null !== ee
    }

    function Ke(ee, Qe) {
      const je = "number" === typeof ee ? ee : "string" === typeof ee ? Number(ee.replace("px", "")) : NaN;
      return Number.isFinite(je) && je > 0 ? je : Qe
    }

    function ie(ee) {
      return oe(ee) ? ee : void 0
    }

    function Ae(ee) {
      const Qe = "number" === typeof ee ? le.u[ee] : ee;
      return "string" === typeof Qe && Object.hasOwn(le.h, Qe) ? le.h[Qe] : void 0
    }

    function we(ee, Qe) {
      return "string" === typeof ee ? ee : oe(ee) ? "string" === typeof ee.translationKey ? Qe.translate(ee.translationKey, ee.params).map((ee => "string" === typeof ee ? ee : ee.icon)).join("") : "string" === typeof ee.entityName ? Qe.shownPlayerName(ee.entityName) : "" : void 0 === ee || null === ee ? "" : String(ee)
    }

    function fe(ee, Qe, je, le) {
      if (!Array.isArray(ee)) return [];
      const ae = [];
      for (const re of ee) {
        var Re, Ye;
        if (oe(re) && "chatTag" in re) {
          ae.push({
            kind: "rank",
            rank: re
          });
          continue
        }
        if (oe(re) && "icon" in re && !("mainRGB" in re)) {
          const ee = ie(re.style);
          ae.push({
            kind: "icon",
            icon: String(re.icon),
            size: Ke(null === ee || void 0 === ee ? void 0 : ee.fontSize, ne.DEFAULT_FONT_SIZE),
            colour: (0, Me.ac)(ee)
          });
          continue
        }
        if (oe(re) && (0, Me.Cb)(re)) {
          ae.push({
            kind: "text",
            text: "",
            size: Qe,
            colour: le
          });
          continue
        }
        let ee, Ae;
        oe(re) && (0, Me.zb)(re) ? (ee = je.keyBindingText(String(re.action)), Ae = ie(re.style)) : oe(re) && "str" in re ? (ee = re.str, Ae = ie(re.style)) : ee = re;
        const fe = Ke(null === (Re = Ae) || void 0 === Re ? void 0 : Re.fontSize, Qe),
          Ne = null !== (Ye = (0, Me.ac)(Ae)) && void 0 !== Ye ? Ye : le;
        if (oe(ee) && "string" === typeof ee.translationKey) {
          const Qe = je.translate(ee.translationKey, ee.params);
          if (Qe.some((ee => "string" !== typeof ee))) {
            for (const ee of Qe) ae.push("string" === typeof ee ? {
              kind: "text",
              text: ee,
              size: fe,
              colour: Ne
            } : {
              kind: "icon",
              icon: ee.icon,
              size: fe
            });
            continue
          }
        }
        ae.push({
          kind: "text",
          text: we(ee, je),
          size: fe,
          colour: Ne
        })
      }
      return ae
    }

    function Ne(ee) {
      return void 0 !== ee && "rank" !== ee.kind
    }

    function Pe(ee, Qe) {
      const je = Ne(ee),
        le = Ne(Qe);
      return void 0 === ee && !le || !je && void 0 === Qe ? 0 : je !== le ? .5 * ne.HORIZONTAL_PADDING : 0
    }

    function me(ee) {
      return "rank" === ee.kind ? ne.DEFAULT_FONT_SIZE : ee.size
    }

    function pe(ee, Qe, je) {
      return "icon" === ee.kind ? ee.size : "rank" === ee.kind ? ee.rank.icon === le.k ? ae.e + ne.HORIZONTAL_PADDING : function(ee, Qe) {
        const je = Qe.rankIcon(ee.rank.icon);
        return je ? Ye * (je.width / je.height) : Ye
      }(ee, je) + ne.HORIZONTAL_PADDING : (je.glyphsShown(ee.text), Qe.font = re(ee.size), Qe.measureText(ee.text).width)
    }

    function ce(ee, Qe, je) {
      if (0 === ee.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let le = 0;
      for (const Re of ee) le = Math.max(le, me(Re));
      const Me = [];
      let ae = Pe(void 0, ee[0]);
      for (let Re = 0; Re < ee.length; Re++) {
        const le = ae;
        ae += pe(ee[Re], Qe, je), ae += Pe(ee[Re], ee[Re + 1]), Me.push({
          x: le,
          width: ae - le
        })
      }
      return {
        width: ae,
        height: le + ne.VERTICAL_PADDING,
        sizes: Me
      }
    }

    function ve(ee, Qe, je, le, Me, ae, Re) {
      Qe += Pe(void 0, ee[0]);
      for (let ne = 0; ne < ee.length; ne++) {
        const Ye = Se(ee[ne], Qe, je, le, Me, ae, Re);
        Qe += 0 === Ye ? 0 : Ye + Pe(ee[ne], ee[ne + 1])
      }
    }

    function Se(ee, Qe, je, Me, oe, Ke, ie, Ae) {
      var we;
      if ("icon" === ee.kind) {
        const le = (0, Re.h)(ee.icon);
        var fe;
        if (le) return function(ee, Qe, je, le, Me, ae) {
          const Re = le / Math.max(ee.width, ee.height);
          Ge(ae, new Path2D(ee.path), Qe + (le - ee.width * Re) / 2, je + (le - ee.height * Re) / 2, Re, Me, "black")
        }(le, Qe, je + ne.VERTICAL_PADDING / 2, ee.size, null !== (fe = ee.colour) && void 0 !== fe ? fe : "white", oe), ee.size;
        const Me = Ke.iconImage(ee.icon);
        return Me && ie.push({
          image: Me,
          x: Qe,
          y: je + ne.VERTICAL_PADDING / 2,
          size: ee.size
        }), ee.size
      }
      if ("rank" === ee.kind) {
        const Re = null !== Ae && void 0 !== Ae ? Ae : pe(ee, oe, Ke);
        return function(ee, Qe, je, Me, Re, ne, re) {
          var oe, Ke;
          const {
            rank: ie
          } = ee;
          if (ie.icon === le.k) return void(0, ae.g)(ne, Qe, je, Me, Re, ((ee, Qe, je, le, Me, ae) => {
            Ge(ne, ee, Qe, je, le, Me, ae)
          }));
          ne.fillStyle = ie.mainRGB, ne.fillRect(Qe, je, Me, Re);
          const Ae = re.rankIcon(ie.icon);
          if (!Ae) return;
          const we = Ye / Ae.height,
            fe = Qe + (Me - Ae.width * we) / 2,
            Ne = je + (Re - Ye) / 2;
          Ge(ne, new Path2D(Ae.path), fe, Ne, we, (null === (oe = ie.nameTag) || void 0 === oe ? void 0 : oe.iconRGB) || "white", (null === (Ke = ie.nameTag) || void 0 === Ke ? void 0 : Ke.iconShadowRGB) || "black")
        }(ee, Qe, je, Re, Me, oe, Ke), Re
      }
      if (0 === ee.text.length) return 0;
      const Ne = re(ee.size);
      oe.font = Ne;
      const Pe = null !== Ae && void 0 !== Ae ? Ae : oe.measureText(ee.text).width;
      return function(ee, Qe, je, le, Me, ae) {
        const Re = ne.TEXT_SHADOW_WIDTH;
        ae.font = le, ae.fillStyle = "black";
        for (const ne of [-1, 1])
          for (const le of [-1, 1]) ae.fillText(ee, Qe + Re * ne, je + Re * le);
        ae.fillStyle = Me, ae.fillText(ee, Qe, je)
      }(ee.text, Qe, je + Me - ne.VERTICAL_PADDING + 5, Ne, null !== (we = ee.colour) && void 0 !== we ? we : "white", oe), Pe
    }

    function he(ee, Qe) {
      for (const {
          image: je,
          x: le,
          y: Me,
          size: ae
        }
        of ee) Qe.imageSmoothingEnabled = !1, Qe.drawImage(je, le, Me, ae, ae)
    }

    function Ge(ee, Qe, je, le, Me, ae, Re) {
      const Ye = ne.TEXT_SHADOW_WIDTH;
      for (const ne of [-1, 1])
        for (const ae of [-1, 1]) Fe(ee, Qe, je + Ye * ne, le + Ye * ae, Me, Re);
      Fe(ee, Qe, je, le, Me, ae)
    }

    function Fe(ee, Qe, je, le, Me, ae) {
      ee.save(), ee.translate(je, le), ee.scale(Me, Me), ee.fillStyle = ae, ee.fill(Qe), ee.restore()
    }
  },
  39552: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => QQ,
      e: () => nQ,
      f: () => Ve,
      h: () => Ze,
      l: () => De,
      o: () => eQ,
      q: () => oQ,
      t: () => ue,
      w: () => xe
    });
    var le = je(6085),
      Me = je(6118),
      ae = je(37130),
      Re = je(5422),
      ne = je(5415),
      Ye = je(1695),
      re = je(39464),
      oe = je(117),
      Ke = je(1486),
      ie = je(39493),
      Ae = je(39559),
      we = je(450),
      fe = je(39563);
    const Ne = "Jetbrains Mono",
      Pe = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      me = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function pe(ee) {
      return ee.split(",").map((ee => {
        const [Qe, je = Qe] = ee.slice(2).split("-");
        return [parseInt(Qe, 16), parseInt(je, 16)]
      }))
    }
    const ce = {
        latin: pe(Pe),
        rest: pe(me)
      },
      ve = new RegExp(`[${ce.rest.map((ee=>{let[Qe,je]=ee;return`\\u{${Qe.toString(16)}}-\\u{${je.toString(16)}}`})).join("")}]`, "u");

    function Se(ee) {
      return Qe => {
        console.warn(`[bloxd-wasm-client] the text font's ${ee} file did not load`, Qe)
      }
    }
    const he = ["latin", "rest"];
    const Ge = new Set,
      Fe = new Set;
    let ge = !1;
    var te = je(39577),
      Be = je(10443),
      ze = je(9882),
      Le = je(10047),
      Te = je(10155),
      Ue = je(10275),
      qe = je(10295),
      Je = je(10309),
      We = je(39483);
    const Ce = {
        youtube: Be.f,
        "person-military-pointing": ze.h,
        sparkle: Le.e,
        user: Te.h,
        wifi: Ue.faWifi,
        wrench: qe.g,
        zap: Je.h,
        ...ie.c
      },
      ye = new Map(Object.entries(Ce).map((ee => {
        let [Qe, je] = ee;
        return [Qe, (0, We.d)(je)]
      })));
    let Ie = !1;
    const He = new Set;
    const se = 397,
      be = 1,
      de = {
        translate: ee => [ee],
        keyBindingText: ee => ee,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let ke = null,
      Oe = 0,
      Xe = "none";

    function xe() {
      return Oe
    }
    const Ee = new Set;

    function Ve(ee) {
      return Ee.add(ee), () => {
        Ee.delete(ee)
      }
    }

    function ue() {
      Oe++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (Ge.clear(), Fe.clear(), ge = !1, Xe = "all") : "none" === Xe && (Xe = "notBoards");
      for (const ee of Ee) ee()
    }(0, ie.j)((() => {
      ue(!1)
    })), (0, Ye.s)((() => {
      (function() {
        const ee = Ie;
        return Ie = !1, ee
      })() && ue(!1)
    }));
    const Ze = new class {
      constructor(ee) {
        this.loaded = ee, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(Ne, `url(${(0,fe.g)()}) format("woff2")`, {
            unicodeRange: Pe
          }).load().then((ee => {
            document.fonts.add(ee), this.land("latin")
          }), Se("Latin"));
          const ee = new FontFace(Ne, `url(${(0,fe.k)()}) format("woff2")`, {
            unicodeRange: me,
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
      drawsWithout(ee, Qe) {
        return !this.landed.has(ee) && ("latin" === ee || ve.test(Qe) || Qe.includes("\\u"))
      }
      loadRest() {
        var ee;
        this.restWanted || (this.restWanted = !0, null === (ee = this.rest) || void 0 === ee || ee.load())
      }
      async untilLoadedFor(ee) {
        await this.load(), this.loadFor(ee), await document.fonts.load(`16px '${Ne}'`, ee).catch((Qe => {
          console.warn("[bloxd-wasm-client] the text font did not load for", ee, Qe)
        }))
      }
      loadFor(ee) {
        !this.restWanted && ve.test(ee) && this.loadRest()
      }
    }((ee => {
      ue(function(ee) {
        return Ge.has(ee)
      }(ee))
    }));

    function De(ee) {
      Object.assign(de, ee), de.loadsFontRest && Ze.loadRest(), ue(!1)
    }

    function eQ(ee) {
      if (ee === ke) return;
      const Qe = ke;
      ke = ee,
        function(ee) {
          if (ge) return !0;
          const Qe = ee.flatMap((ee => null === ee ? [] : [(0, we.xc)(ee)]));
          for (const je of Fe)
            for (const ee of Qe)
              if (je.includes(ee)) return !0;
          return !1
        }([Qe, ee]) && ue()
    }

    function QQ(ee) {
      if ("none" === Xe || null === ee) return;
      ee(se, "all" === Xe ? 0 : be, new Uint8Array(0)) && (Xe = "none")
    }
    const jQ = new Map,
      lQ = new Map;

    function MQ(ee, Qe, je) {
      var le;
      const Me = je ? `${ee}#${je.join(",")}` : ee,
        ae = jQ.get(Me);
      if (ae) return ae.image;
      const Re = {
        image: null !== (le = lQ.get(Me)) && void 0 !== le ? le : null
      };
      return jQ.set(Me, Re), Qe().then((async ee => {
        if (null === ee) return null;
        const Qe = new Image;
        Qe.crossOrigin = "anonymous", Qe.src = ee, await Qe.decode();
        const le = await createImageBitmap(Qe);
        if (!je) return le;
        try {
          return function(ee, Qe) {
            let [je, le, Me] = Qe;
            const ae = (0, re.f)(ee.width, ee.height),
              {
                canvas: Re
              } = ae;
            return ae.drawImage(ee, 0, 0), ae.globalCompositeOperation = "multiply", ae.fillStyle = `rgb(${je}, ${le}, ${Me})`, ae.fillRect(0, 0, Re.width, Re.height), ae.globalCompositeOperation = "destination-in", ae.drawImage(ee, 0, 0), Re
          }(le, je)
        } finally {
          le.close()
        }
      })).then((ee => {
        jQ.get(Me) === Re && lQ.delete(Me), ee !== Re.image && (Re.image = ee, ue(!1))
      }), (Qe => {
        console.warn(`[bloxd-wasm-client] text icon ${ee} did not load`, Qe), jQ.get(Me) === Re && (jQ.delete(Me), lQ.delete(Me), null !== Re.image && ue(!1))
      })), Re.image
    }(0, Ae.b)((() => {
      lQ.clear();
      for (const [ee, {
          image: Qe
        }] of jQ) null !== Qe && lQ.set(ee, Qe);
      jQ.clear(), ue(!1)
    }));
    const aQ = new Set(le.e),
      RQ = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function nQ() {
      (0, te.f)().catch((() => {}))
    }

    function YQ(ee) {
      return aQ.has(ee) ? MQ(`icon:${ee}`, (async () => {
        var Qe, je;
        return null !== (Qe = null === (je = (0, Ae.f)()) || void 0 === je ? void 0 : je.textureUrl(ee)) && void 0 !== Qe ? Qe : (await (0, te.c)()).ingameIconUrl(ee)
      })) : null
    }
    let rQ = "unasked";
    const oQ = {
      get canSeeRealPlayerNames() {
        return oe.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return oe.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return ke
      },
      shownPlayerName: ee => (0, Ke.g)(ee, de.hiddenNames),
      translate: (ee, Qe) => {
        const je = "object" === typeof Qe && null !== Qe ? Qe : void 0;
        return de.translate(ee, (0, Ke.i)(je, de.hiddenNames))
      },
      keyBindingText: ee => de.keyBindingText(ee),
      socialBadge: ee => de.socialBadge(ee, de.hiddenNames),
      iconImage: function(ee) {
        if (aQ.has(ee)) return YQ(ee);
        if ("unasked" === rQ && (rQ = "loading", (0, ne.e)().then((() => {
            rQ = "in", ue(!1)
          }), (ee => {
            rQ = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", ee)
          }))), "in" !== rQ) return null;
        const Qe = (0, Re.b)(ee),
          je = void 0 === Qe ? void 0 : (0, ae.itemTypeNameOf)(Qe);
        if ("Gun" === je) return null;
        const le = (0, ne.c)(ee),
          Ye = void 0 !== je && RQ.has(je);
        if (Ye && void 0 === le) return null;
        const re = void 0 !== Qe && "GrayscaleArmour" === (0, ae.itemTypeOf)(Qe) || Object.hasOwn(Me.d, ee),
          oe = null !== le && void 0 !== le ? le : ee;
        return MQ(Ye ? `block:${oe}` : `item:${oe}`, (async () => {
          var ee, Qe;
          const je = (0, Ae.f)(),
            le = await (0, te.f)();
          return null !== (ee = null !== (Qe = null === je || void 0 === je ? void 0 : je.textureUrl(oe)) && void 0 !== Qe ? Qe : le.itemSpriteUrl(oe)) && void 0 !== ee ? ee : Ye ? null : le.notFoundUrl()
        }), re ? (0, Me.h)(ee) : void 0)
      },
      effectImage: YQ,
      rankIcon: function(ee) {
        const Qe = ye.get(ee);
        if (Qe) return Qe;
        const je = (0, Ye.f)(ee, (0, Ye.j)(ee));
        if (!je) return (0, Ye.h)("brands") && (0, Ye.h)("solid") ? He.has(ee) || (He.add(ee), console.warn(`[bloxd-wasm-client] unknown rank icon "${ee}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : Ie = !0, null;
        const le = (0, We.d)(je);
        return ye.set(ee, le), le
      },
      glyphsShown: ee => {
        Ze.loadFor(ee)
      },
      boardDrawn: (ee, Qe) => {
        ! function(ee, Qe, je) {
          for (const le of he) je.drawsWithout(le, ee) && Ge.add(le);
          !Qe || ge || Fe.has(ee) || (Fe.add(ee), Fe.size > 64 && (Fe.clear(), ge = !0))
        }(ee, Qe, Ze)
      }
    }
  },
  39563: (ee, Qe, je) => {
    function le() {
      return je(39568)
    }

    function Me() {
      return je(39575)
    }

    function ae(ee) {
      return ["pl", "ru", "tr", "uk", "vi"].includes(ee)
    }
    je.d(Qe, {
      e: () => ae,
      g: () => le,
      k: () => Me
    })
  },
  39568: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
  },
  39575: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);