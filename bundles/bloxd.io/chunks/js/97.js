export const id = 97;
export const ids = [97];
export const modules = {
  5820: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Qe,
      e: () => Fe,
      g: () => ke,
      h: () => Ne,
      i: () => ie,
      m: () => de
    });
    var Be = Pe(1551),
      fe = Pe(5826);
    const Ee = "skyblock_hub";

    function Ne() {
      var ee;
      const Me = (0, Be.c)();
      return Me.gameNameWithVariation !== Ee || null === Me.websocketUrl ? null : `${Me.websocketUrl} ${null!==(ee=Me.lobbyName)&&void 0!==ee?ee:""}`
    }
    const Qe = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      Fe = "other",
      ge = new Map;
    let Ue = null,
      Ke = new Map;

    function ke() {
      ge.clear(), Ue = null
    }

    function ie(ee, Me, Pe, Be) {
      var Ee, ke;
      const ie = Ne();
      if (null === ie) return;
      ie !== Ue && (ge.clear(), Ue = ie);
      const de = (0, fe.m)(ee, {}),
        me = "string" === typeof de.opts ? de.opts : null,
        Oe = "string" === typeof de.top ? de.top : null,
        Re = JSON.stringify(null !== (Ee = de.around) && void 0 !== Ee ? Ee : null),
        ue = function(ee) {
          var Me;
          const Pe = null === (Me = (0, fe.m)(ee, null)) || void 0 === Me ? void 0 : Me.leaderboard;
          return "string" === typeof Pe ? Pe : ""
        }(me),
        Ze = null !== (ke = Qe.get(ue)) && void 0 !== ke ? ke : Fe;
      let Se = Ke.get(Ze);
      void 0 === Se && (Se = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, Ke.set(Ze, Se)), Se.rasters++, Se.pixels += Me * Pe, Se.ms += Be;
      const re = ge.get(ue);
      void 0 === re ? Se.first++ : re.text === ee ? Se.same++ : re.top !== Oe ? Se.top++ : re.around !== Re ? Se.around++ : Se.opts++, ge.set(ue, {
        text: ee,
        top: Oe,
        around: Re
      })
    }

    function de() {
      const ee = Ke;
      return Ke = new Map, ee
    }
  },
  38548: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Qe,
      h: () => Ne
    });
    var Be = Pe(4743);
    let fe = null,
      Ee = null;

    function Ne() {
      return Ee ??= Pe.e(257).then((() => Pe(38405))).then((ee => {
        let {
          ITEM_SPRITES: Me,
          ITEM_SPRITES_WITHOUT_FILE: Pe,
          ITEM_FILES_WITHOUT_SPRITE: Ee
        } = ee;
        fe = function(ee, Me, Pe) {
          const fe = new Set,
            Ee = (0, Be.w)(Me);
          let Ne = 0;
          for (const [Be, Qe] of ee.entries()) Be === Ee[Ne] ? Ne++ : fe.add(Qe);
          if ("" !== Pe)
            for (const Qe of Pe.split(Be.r)) fe.add(Qe);
          return fe
        }(Me.split(Be.r), Pe, Ee)
      }), (ee => {
        throw Ee = null, ee
      })), Ee
    }

    function Qe(ee) {
      var Me, Pe;
      return null !== (Me = null === (Pe = fe) || void 0 === Pe ? void 0 : Pe.has(ee)) && void 0 !== Me && Me
    }
  },
  38534: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ue,
      e: () => Fe,
      h: () => Qe,
      l: () => ge
    });
    var Be = Pe(2277);
    let fe = null,
      Ee = 0;
    const Ne = new Set;

    function Qe() {
      return fe
    }

    function Fe() {
      return Ee
    }

    function ge(ee) {
      fe = ee, Ee++, (0, Be.c)();
      for (const Me of Ne) Me()
    }

    function Ue(ee) {
      Ne.add(ee)
    }
  },
  38540: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne,
      h: () => Qe
    });
    var Be = Pe(38548);
    let fe = null,
      Ee = null;

    function Ne() {
      return fe ??= Pe.e(78).then((() => Pe(43992))).catch((ee => {
        throw fe = null, ee
      })), fe
    }

    function Qe() {
      return Ee ??= Promise.all([Ne(), (0, Be.h)()]).then((ee => {
        let [Me] = ee;
        return Me
      }), (ee => {
        throw Ee = null, ee
      })), Ee
    }
  },
  38454: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => re
    });
    var Be = Pe(5451),
      fe = Pe(1433),
      Ee = Pe(651),
      Ne = Pe(2375),
      Qe = Pe(38461),
      Fe = Pe(38445);
    const ge = 10,
      Ue = 3,
      Ke = 3,
      ke = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      ie = 64,
      de = 69;

    function me(ee) {
      return "object" !== typeof ee || null === ee || Array.isArray(ee) ? void 0 : ee
    }
    const Oe = new Set(Be.b);

    function Re(ee, Me) {
      return "string" === typeof ee ? (0, Fe.o)(ee, Me) : Me
    }

    function ue(ee) {
      return Re(ee.width, Ue)
    }

    function Ze(ee, Me) {
      var Pe;
      const Be = null !== (Pe = ee.applyTo) && void 0 !== Pe ? Pe : "both";
      return "both" === Be || Be === Me
    }

    function Se(ee) {
      const Me = ue(ee);
      return "glow" === ee.style ? Me * Ke : Math.ceil(Me / 2) + 1
    }

    function re(ee, Me, Pe) {
      var Be, Ue;
      const re = null !== (Be = me(ee.info)) && void 0 !== Be ? Be : {},
        Ie = "string" === typeof ee.name ? ee.name : "",
        De = re.subtitle;
      if (Array.isArray(re.content) && 0 === re.content.length && !(Array.isArray(De) && De.length > 0)) return null;
      const be = "number" === typeof ee.hideNameSeed ? ee.hideNameSeed : null,
        ve = "" === Ie || !0 === ee.mesh ? Ie : (0, fe.d)(Ie, !Pe.canSeeRealPlayerNames, be);
      if (!ve && !re.content) return null;
      const ne = "string" === typeof ee.colour ? ee.colour : "default",
        Ae = Object.hasOwn(Ee.q, ne) ? Ee.q[ne] : void 0,
        ae = re.content ? (0, Fe.i)(re.content, Fe.d.DEFAULT_FONT_SIZE, Pe, Ae) : [{
          kind: "text",
          text: ve,
          size: Fe.d.DEFAULT_FONT_SIZE,
          colour: Ae
        }],
        oe = [],
        we = "boolean" === typeof ee.player ? ee.player : Array.isArray(ee.ranks),
        Je = we ? (0, Qe.f)(re.backgroundColor) : null;
      Je && oe.push({
        kind: "rank",
        rank: Je
      });
      for (const fe of Array.isArray(ee.ranks) ? ee.ranks : []) {
        const ee = (0, Fe.q)(fe);
        null !== ee && void 0 !== ee && ee.nameTag && ee.visible && oe.push({
          kind: "rank",
          rank: ee
        })
      }
      oe.push(...ae);
      const Xe = we && "" !== Ie ? Pe.socialBadge(Ie) : null;
      null !== Xe && oe.push({
        kind: "rank",
        rank: Ne.g[Xe]
      }), "number" === typeof ee.KQ && oe.push({
        kind: "text",
        text: ` ${ee.KQ}m`,
        size: Fe.d.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const le = De ? (0, Fe.i)(De, Fe.d.DEFAULT_SUBTITLE_FONT_SIZE, Pe) : null,
        Ge = "string" === typeof re.backgroundColor ? re.backgroundColor : "#22283b",
        Ve = "string" === typeof re.subtitleBackgroundColor ? re.subtitleBackgroundColor : "#1a1e2d",
        ye = me(re.healthbar),
        Le = me(re.border),
        Ce = Array.isArray(ee.effects) ? ee.effects.filter((ee => "string" === typeof ee && Oe.has(ee))) : [],
        We = "number" === typeof ee.health ? Math.max(0, Math.min(1, ee.health)) : null,
        Ye = (0, Fe.e)(oe, Me, Pe),
        Te = (0, Fe.e)(null !== le && void 0 !== le ? le : [], Me, Pe),
        xe = {
          width: Fe.d.EFFECT_ICON_SIZE * Ce.length,
          height: Ce.length > 0 ? Fe.d.EFFECT_ICON_SIZE : 0
        },
        He = Le && Ze(Le, "nametag") ? Se(Le) : 0,
        qe = Re(null === ye || void 0 === ye ? void 0 : ye.height, ge),
        ze = Le && Ze(Le, "healthbar") ? Se(Le) : 0,
        pe = "never" === (null !== (Ue = null === ye || void 0 === ye ? void 0 : ye.display) && void 0 !== Ue ? Ue : "onDamage") ? 0 : qe + ze,
        ce = Math.max(xe.height, He),
        je = Math.max(Fe.d.VERTICAL_PADDING, pe, He);
      let se = Math.max(Ye.width, Te.width, xe.width);
      if (Le) {
        const ee = Se(Le) + Fe.d.HORIZONTAL_PADDING / 2;
        se = Math.max(se, Math.max(Ye.width, Te.width) + Fe.d.HORIZONTAL_PADDING + 2 * ee)
      }
      const he = Ye.height + Te.height + ce + je,
        te = Ye.width + Fe.d.HORIZONTAL_PADDING,
        eM = Te.width + Fe.d.HORIZONTAL_PADDING,
        MM = Math.max(te, eM),
        PM = (se - MM) / 2,
        BM = Math.max(xe.height, He);
      return {
        width: se,
        height: he,
        draw: ee => {
          const Me = [];
          if (ee.fillStyle = Ge, ee.fillRect(PM, BM, MM, Ye.height), (0, Fe.l)(oe, (se - te) / 2 + Fe.d.HORIZONTAL_PADDING / 2, BM, Ye.height, ee, Pe, Me), le) {
            const Be = BM + Ye.height;
            ee.fillStyle = Ve, ee.fillRect(PM, Be, MM, Te.height), (0, Fe.l)(le, (se - eM) / 2 + Fe.d.HORIZONTAL_PADDING / 2, Be, Te.height, ee, Pe, Me)
          }
          let Be = null;
          if (null !== We) {
            const Me = he - qe - ze;
            null !== ye && void 0 !== ye && ye.backgroundColour && (ee.fillStyle = ye.backgroundColour, ee.fillRect(PM, Me, MM, qe)), ee.fillStyle = function(ee, Me) {
              const Pe = null === ee || void 0 === ee ? void 0 : ee.foregroundColour;
              if ("string" === typeof Pe) return Pe;
              const Be = [...Array.isArray(Pe) && Pe.length > 0 ? Pe : ke].sort(((ee, Me) => ee.healthFraction - Me.healthFraction)),
                fe = Be.find((ee => Me <= ee.healthFraction));
              return (null !== fe && void 0 !== fe ? fe : Be[Be.length - 1]).colour
            }(ye, We), ee.fillRect(PM, Me, Math.round(MM * We), qe), Be = {
              x: PM,
              y: Me,
              width: MM,
              height: qe
            }
          }
          if (Le) {
            const Me = [];
            Ze(Le, "nametag") && Me.push({
              x: PM,
              y: BM,
              width: MM,
              height: Ye.height + (le ? Te.height : 0)
            }), Be && Ze(Le, "healthbar") && Me.push(Be), Me.length > 0 && function(ee, Me, Pe) {
              const Be = ue(Me),
                fe = Be / 2,
                Ee = ee => ee.width > 0 && ee.height > 0,
                Ne = Pe.map((ee => ({
                  x: ee.x + fe,
                  y: ee.y + fe,
                  width: ee.width - Be,
                  height: ee.height - Be
                }))).filter(Ee);
              if (0 === Ne.length) return;
              const Qe = Me => {
                const Pe = Me.filter(Ee);
                if (0 !== Pe.length) {
                  ee.beginPath();
                  for (const Me of Pe) ee.rect(Me.x, Me.y, Me.width, Me.height);
                  ee.stroke()
                }
              };
              if (ee.save(), ee.strokeStyle = Me.colour, ee.lineWidth = Be, ee.lineJoin = "round", "glow" === Me.style) ee.shadowColor = Me.colour, ee.shadowBlur = Be * Ke, Qe(Ne), Qe(Ne);
              else if ("double" === Me.style) {
                Qe(Ne);
                const ee = Be + 2;
                Qe(Ne.map((Me => ({
                  x: Me.x + ee,
                  y: Me.y + ee,
                  width: Me.width - 2 * ee,
                  height: Me.height - 2 * ee
                }))))
              } else Qe(Ne);
              ee.restore()
            }(ee, Le, Me)
          }(0, Fe.j)(Me, ee);
          for (let fe = 0; fe < Ce.length; fe++) {
            const Me = Pe.effectImage(Ce[fe]);
            Me && (ee.imageSmoothingEnabled = !1, ee.drawImage(Me, 5 + de * fe, 5, ie, ie))
          }
        }
      }
    }
  },
  38445: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Qe,
      e: () => re,
      i: () => Oe,
      j: () => be,
      k: () => De,
      l: () => Ie,
      o: () => ke,
      q: () => de
    });
    var Be = Pe(651),
      fe = Pe(340),
      Ee = Pe(2389),
      Ne = Pe(38450);
    const Qe = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      Fe = 41,
      ge = Qe.DEFAULT_FONT_SIZE + Qe.VERTICAL_PADDING / 2;

    function Ue(ee) {
      return `bolder ${ee}px 'Jetbrains Mono'`
    }

    function Ke(ee) {
      return "object" === typeof ee && null !== ee
    }

    function ke(ee, Me) {
      const Pe = "number" === typeof ee ? ee : "string" === typeof ee ? Number(ee.replace("px", "")) : NaN;
      return Number.isFinite(Pe) && Pe > 0 ? Pe : Me
    }

    function ie(ee) {
      return Ke(ee) ? ee : void 0
    }

    function de(ee) {
      const Me = "number" === typeof ee ? Be.r[ee] : ee;
      return "string" === typeof Me && Object.hasOwn(Be.f, Me) ? Be.f[Me] : void 0
    }

    function me(ee, Me) {
      return "string" === typeof ee ? ee : Ke(ee) ? "string" === typeof ee.translationKey ? Me.translate(ee.translationKey, ee.params).map((ee => "string" === typeof ee ? ee : ee.icon)).join("") : "string" === typeof ee.entityName ? Me.shownPlayerName(ee.entityName) : "" : void 0 === ee || null === ee ? "" : String(ee)
    }

    function Oe(ee, Me, Pe, Be) {
      if (!Array.isArray(ee)) return [];
      const Ee = [];
      for (const ge of ee) {
        var Ne, Fe;
        if (Ke(ge) && "chatTag" in ge) {
          Ee.push({
            kind: "rank",
            rank: ge
          });
          continue
        }
        if (Ke(ge) && "icon" in ge && !("mainRGB" in ge)) {
          const ee = ie(ge.style);
          Ee.push({
            kind: "icon",
            icon: String(ge.icon),
            size: ke(null === ee || void 0 === ee ? void 0 : ee.fontSize, Qe.DEFAULT_FONT_SIZE),
            colour: (0, fe.rc)(ee)
          });
          continue
        }
        if (Ke(ge) && (0, fe.Qb)(ge)) {
          Ee.push({
            kind: "text",
            text: "",
            size: Me,
            colour: Be
          });
          continue
        }
        let ee, Ue;
        Ke(ge) && (0, fe.Nb)(ge) ? (ee = Pe.keyBindingText(String(ge.action)), Ue = ie(ge.style)) : Ke(ge) && "str" in ge ? (ee = ge.str, Ue = ie(ge.style)) : ee = ge;
        const de = ke(null === (Ne = Ue) || void 0 === Ne ? void 0 : Ne.fontSize, Me),
          Oe = null !== (Fe = (0, fe.rc)(Ue)) && void 0 !== Fe ? Fe : Be;
        if (Ke(ee) && "string" === typeof ee.translationKey) {
          const Me = Pe.translate(ee.translationKey, ee.params);
          if (Me.some((ee => "string" !== typeof ee))) {
            for (const ee of Me) Ee.push("string" === typeof ee ? {
              kind: "text",
              text: ee,
              size: de,
              colour: Oe
            } : {
              kind: "icon",
              icon: ee.icon,
              size: de
            });
            continue
          }
        }
        Ee.push({
          kind: "text",
          text: me(ee, Pe),
          size: de,
          colour: Oe
        })
      }
      return Ee
    }

    function Re(ee) {
      return void 0 !== ee && "rank" !== ee.kind
    }

    function ue(ee, Me) {
      const Pe = Re(ee),
        Be = Re(Me);
      return void 0 === ee && !Be || !Pe && void 0 === Me ? 0 : Pe !== Be ? .5 * Qe.HORIZONTAL_PADDING : 0
    }

    function Ze(ee) {
      return "rank" === ee.kind ? Qe.DEFAULT_FONT_SIZE : ee.size
    }

    function Se(ee, Me, Pe) {
      return "icon" === ee.kind ? ee.size : "rank" === ee.kind ? ee.rank.icon === Be.k ? ge * Ee.e : function(ee, Me) {
        const Pe = Me.rankIcon(ee.rank.icon);
        return Pe ? Fe * (Pe.width / Pe.height) : Fe
      }(ee, Pe) + Qe.HORIZONTAL_PADDING : (Pe.glyphsShown(ee.text), Me.font = Ue(ee.size), Me.measureText(ee.text).width)
    }

    function re(ee, Me, Pe) {
      if (0 === ee.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let Be = 0;
      for (const Ne of ee) Be = Math.max(Be, Ze(Ne));
      const fe = [];
      let Ee = ue(void 0, ee[0]);
      for (let Ne = 0; Ne < ee.length; Ne++) {
        const Be = Ee;
        Ee += Se(ee[Ne], Me, Pe), Ee += ue(ee[Ne], ee[Ne + 1]), fe.push({
          x: Be,
          width: Ee - Be
        })
      }
      return {
        width: Ee,
        height: Be + Qe.VERTICAL_PADDING,
        sizes: fe
      }
    }

    function Ie(ee, Me, Pe, Be, fe, Ee, Ne) {
      Me += ue(void 0, ee[0]);
      for (let Qe = 0; Qe < ee.length; Qe++) {
        const Fe = De(ee[Qe], Me, Pe, Be, fe, Ee, Ne);
        Me += 0 === Fe ? 0 : Fe + ue(ee[Qe], ee[Qe + 1])
      }
    }

    function De(ee, Me, Pe, fe, Ke, ke, ie, de) {
      var me;
      if ("icon" === ee.kind) {
        const Be = (0, Ne.i)(ee.icon);
        var Oe;
        if (Be) return function(ee, Me, Pe, Be, fe, Ee) {
          const Ne = Be / Math.max(ee.width, ee.height);
          ve(Ee, new Path2D(ee.path), Me + (Be - ee.width * Ne) / 2, Pe + (Be - ee.height * Ne) / 2, Ne, fe, "black")
        }(Be, Me, Pe + Qe.VERTICAL_PADDING / 2, ee.size, null !== (Oe = ee.colour) && void 0 !== Oe ? Oe : "white", Ke), ee.size;
        const fe = ke.iconImage(ee.icon);
        return fe && ie.push({
          image: fe,
          x: Me,
          y: Pe + Qe.VERTICAL_PADDING / 2,
          size: ee.size
        }), ee.size
      }
      if ("rank" === ee.kind) {
        const Ne = null !== de && void 0 !== de ? de : Se(ee, Ke, ke);
        return function(ee, Me, Pe, fe, Ne, Qe, Ue) {
          var Ke, ke;
          const {
            rank: ie
          } = ee;
          if (ie.icon === Be.k) return void(0, Ee.i)(Qe, Me, Pe + (Ne - ge) / 2, ge);
          Qe.fillStyle = ie.mainRGB, Qe.fillRect(Me, Pe, fe, Ne);
          const de = Ue.rankIcon(ie.icon);
          if (!de) return;
          const me = Fe / de.height,
            Oe = Me + (fe - de.width * me) / 2,
            Re = Pe + (Ne - Fe) / 2;
          ve(Qe, new Path2D(de.path), Oe, Re, me, (null === (Ke = ie.nameTag) || void 0 === Ke ? void 0 : Ke.iconRGB) || "white", (null === (ke = ie.nameTag) || void 0 === ke ? void 0 : ke.iconShadowRGB) || "black")
        }(ee, Me, Pe, Ne, fe, Ke, ke), Ne
      }
      if (0 === ee.text.length) return 0;
      const Re = Ue(ee.size);
      Ke.font = Re;
      const ue = null !== de && void 0 !== de ? de : Ke.measureText(ee.text).width;
      return function(ee, Me, Pe, Be, fe, Ee) {
        const Ne = Qe.TEXT_SHADOW_WIDTH;
        Ee.font = Be, Ee.fillStyle = "black";
        for (const Qe of [-1, 1])
          for (const Be of [-1, 1]) Ee.fillText(ee, Me + Ne * Qe, Pe + Ne * Be);
        Ee.fillStyle = fe, Ee.fillText(ee, Me, Pe)
      }(ee.text, Me, Pe + fe - Qe.VERTICAL_PADDING + 5, Re, null !== (me = ee.colour) && void 0 !== me ? me : "white", Ke), ue
    }

    function be(ee, Me) {
      for (const {
          image: Pe,
          x: Be,
          y: fe,
          size: Ee
        }
        of ee) Me.imageSmoothingEnabled = !1, Me.drawImage(Pe, Be, fe, Ee, Ee)
    }

    function ve(ee, Me, Pe, Be, fe, Ee, Ne) {
      const Fe = Qe.TEXT_SHADOW_WIDTH;
      for (const Qe of [-1, 1])
        for (const Ee of [-1, 1]) ne(ee, Me, Pe + Fe * Qe, Be + Fe * Ee, fe, Ne);
      ne(ee, Me, Pe, Be, fe, Ee)
    }

    function ne(ee, Me, Pe, Be, fe, Ee) {
      ee.save(), ee.translate(Pe, Be), ee.scale(fe, fe), ee.fillStyle = Ee, ee.fill(Me), ee.restore()
    }
  },
  38531: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => je,
      g: () => PM,
      k: () => He,
      m: () => ze,
      o: () => pe,
      p: () => ce,
      q: () => EM,
      t: () => qe,
      u: () => Te
    });
    var Be = Pe(5451),
      fe = Pe(5480),
      Ee = Pe(36133),
      Ne = Pe(4737),
      Qe = Pe(4728),
      Fe = Pe(1595),
      ge = Pe(38433),
      Ue = Pe(105),
      Ke = Pe(1426),
      ke = Pe(38461),
      ie = Pe(38534),
      de = Pe(38540),
      me = Pe(9599),
      Oe = Pe(8999),
      Re = Pe(9176),
      ue = Pe(9302),
      Ze = Pe(9430),
      Se = Pe(9452),
      re = Pe(9472),
      Ie = Pe(38450);
    const De = {
        youtube: me.h,
        "person-military-pointing": Oe.d,
        sparkle: Re.h,
        user: ue.g,
        wifi: Ze.faWifi,
        wrench: Se.g,
        zap: re.d,
        ...ke.b
      },
      be = new Map(Object.entries(De).map((ee => {
        let [Me, Pe] = ee;
        return [Me, (0, Ie.e)(Pe)]
      })));
    let ve = !1;
    const ne = new Set;
    var Ae = Pe(38550);
    const ae = "Jetbrains Mono",
      oe = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      we = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function Je(ee) {
      return ee.split(",").map((ee => {
        const [Me, Pe = Me] = ee.slice(2).split("-");
        return [parseInt(Me, 16), parseInt(Pe, 16)]
      }))
    }
    const Xe = {
        latin: Je(oe),
        rest: Je(we)
      },
      le = new RegExp(`[${Xe.rest.map((ee=>{let[Me,Pe]=ee;return`\\u{${Me.toString(16)}}-\\u{${Pe.toString(16)}}`})).join("")}]`, "u");

    function Ge(ee) {
      return Me => {
        console.warn(`[bloxd-wasm-client] the text font's ${ee} file did not load`, Me)
      }
    }
    const Ve = 397,
      ye = 1,
      Le = {
        translate: ee => [ee],
        keyBindingText: ee => ee,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let Ce = null,
      We = 0,
      Ye = "none";

    function Te() {
      return We
    }
    const xe = new Set;

    function He(ee) {
      return xe.add(ee), () => {
        xe.delete(ee)
      }
    }

    function qe() {
      We++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? Ye = "all" : "none" === Ye && (Ye = "notBoards");
      for (const ee of xe) ee()
    }(0, ke.i)((() => {
      qe(!1)
    })), (0, Fe.q)((() => {
      (function() {
        const ee = ve;
        return ve = !1, ee
      })() && qe(!1)
    }));
    const ze = new class {
      constructor(ee) {
        this.loaded = ee, this.latin = null, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(ae, `url(${(0,Ae.f)()}) format("woff2")`, {
            unicodeRange: oe
          }).load().then((ee => {
            document.fonts.add(ee), this.loaded()
          }), Ge("Latin"));
          const ee = new FontFace(ae, `url(${(0,Ae.j)()}) format("woff2")`, {
            unicodeRange: we,
            display: "swap"
          });
          document.fonts.add(ee), ee.loaded.then((() => {
            this.loaded()
          }), Ge("rest")), this.rest = ee, this.restWanted && ee.load()
        }
        return this.latin
      }
      loadRest() {
        var ee;
        this.restWanted || (this.restWanted = !0, null === (ee = this.rest) || void 0 === ee || ee.load())
      }
      async untilLoadedFor(ee) {
        await this.load(), this.loadFor(ee), await document.fonts.load(`16px '${ae}'`, ee).catch((Me => {
          console.warn("[bloxd-wasm-client] the text font did not load for", ee, Me)
        }))
      }
      loadFor(ee) {
        !this.restWanted && le.test(ee) && this.loadRest()
      }
    }(qe);

    function pe(ee) {
      Object.assign(Le, ee), Le.loadsFontRest && ze.loadRest(), qe(!1)
    }

    function ce(ee) {
      ee !== Ce && (Ce = ee, qe())
    }

    function je(ee) {
      if ("none" === Ye || null === ee) return;
      ee(Ve, "all" === Ye ? 0 : ye, new Uint8Array(0)) && (Ye = "none")
    }
    const se = new Map,
      he = new Map;

    function te(ee, Me, Pe) {
      var Be;
      const fe = Pe ? `${ee}#${Pe.join(",")}` : ee,
        Ee = se.get(fe);
      if (Ee) return Ee.image;
      const Ne = {
        image: null !== (Be = he.get(fe)) && void 0 !== Be ? Be : null
      };
      return se.set(fe, Ne), Me().then((async ee => {
        if (null === ee) return null;
        const Me = new Image;
        Me.crossOrigin = "anonymous", Me.src = ee, await Me.decode();
        const Be = await createImageBitmap(Me);
        if (!Pe) return Be;
        try {
          return function(ee, Me) {
            let [Pe, Be, fe] = Me;
            const Ee = (0, ge.f)(ee.width, ee.height),
              {
                canvas: Ne
              } = Ee;
            return Ee.drawImage(ee, 0, 0), Ee.globalCompositeOperation = "multiply", Ee.fillStyle = `rgb(${Pe}, ${Be}, ${fe})`, Ee.fillRect(0, 0, Ne.width, Ne.height), Ee.globalCompositeOperation = "destination-in", Ee.drawImage(ee, 0, 0), Ne
          }(Be, Pe)
        } finally {
          Be.close()
        }
      })).then((ee => {
        se.get(fe) === Ne && he.delete(fe), ee !== Ne.image && (Ne.image = ee, qe(!1))
      }), (Me => {
        console.warn(`[bloxd-wasm-client] text icon ${ee} did not load`, Me), se.get(fe) === Ne && (se.delete(fe), he.delete(fe), null !== Ne.image && qe(!1))
      })), Ne.image
    }(0, ie.d)((() => {
      he.clear();
      for (const [ee, {
          image: Me
        }] of se) null !== Me && he.set(ee, Me);
      se.clear(), qe(!1)
    }));
    const eM = new Set(Be.b),
      MM = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function PM() {
      (0, de.h)().catch((() => {}))
    }

    function BM(ee) {
      return eM.has(ee) ? te(`icon:${ee}`, (async () => {
        var Me, Pe;
        return null !== (Me = null === (Pe = (0, ie.h)()) || void 0 === Pe ? void 0 : Pe.textureUrl(ee)) && void 0 !== Me ? Me : (await (0, de.d)()).ingameIconUrl(ee)
      })) : null
    }
    let fM = "unasked";
    const EM = {
      get canSeeRealPlayerNames() {
        return Ue.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return Ue.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return Ce
      },
      shownPlayerName: ee => (0, Ke.g)(ee, Le.hiddenNames),
      translate: (ee, Me) => {
        const Pe = "object" === typeof Me && null !== Me ? Me : void 0;
        return Le.translate(ee, (0, Ke.k)(Pe, Le.hiddenNames))
      },
      keyBindingText: ee => Le.keyBindingText(ee),
      socialBadge: ee => Le.socialBadge(ee, Le.hiddenNames),
      iconImage: function(ee) {
        if (eM.has(ee)) return BM(ee);
        if ("unasked" === fM && (fM = "loading", (0, Qe.g)().then((() => {
            fM = "in", qe(!1)
          }), (ee => {
            fM = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", ee)
          }))), "in" !== fM) return null;
        const Me = (0, Ne.e)(ee),
          Pe = void 0 === Me ? void 0 : (0, Ee.itemTypeNameOf)(Me);
        if ("Gun" === Pe) return null;
        const Be = (0, Qe.e)(ee),
          Fe = void 0 !== Pe && MM.has(Pe);
        if (Fe && void 0 === Be) return null;
        const ge = void 0 !== Me && "GrayscaleArmour" === (0, Ee.itemTypeOf)(Me) || Object.hasOwn(fe.d, ee),
          Ue = null !== Be && void 0 !== Be ? Be : ee;
        return te(Fe ? `block:${Ue}` : `item:${Ue}`, (async () => {
          var ee, Me;
          const Pe = (0, ie.h)(),
            Be = await (0, de.h)();
          return null !== (ee = null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.textureUrl(Ue)) && void 0 !== Me ? Me : Be.itemSpriteUrl(Ue)) && void 0 !== ee ? ee : Fe ? null : Be.notFoundUrl()
        }), ge ? (0, fe.h)(ee) : void 0)
      },
      effectImage: BM,
      rankIcon: function(ee) {
        const Me = be.get(ee);
        if (Me) return Me;
        const Pe = (0, Fe.d)(ee, (0, Fe.k)(ee));
        if (!Pe) return (0, Fe.h)("brands") && (0, Fe.h)("solid") ? ne.has(ee) || (ne.add(ee), console.warn(`[bloxd-wasm-client] unknown rank icon "${ee}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : ve = !0, null;
        const Be = (0, Ie.e)(Pe);
        return be.set(ee, Be), Be
      },
      glyphsShown: ee => {
        ze.loadFor(ee)
      }
    }
  },
  38428: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ue,
      d: () => xe,
      e: () => Je,
      i: () => Ge
    });
    var Be = Pe(38529),
      fe = Pe(5820),
      Ee = Pe(4115),
      Ne = Pe(38433),
      Qe = Pe(38436),
      Fe = Pe(38445);

    function ge(ee, Me, Pe) {
      const Be = "object" === typeof ee && null !== ee ? ee : {},
        fe = function(ee, Me, Pe) {
          if (!Array.isArray(ee) || 0 === ee.length) return [];
          const Be = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const Ee of (0, Fe.i)(ee, Fe.d.DEFAULT_FONT_SIZE, Pe)) {
            if ("text" !== Ee.kind) {
              Be[Be.length - 1].items.push({
                content: Ee,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === Ee.text.length) continue;
            const ee = Be[Be.length - 1].items.reduce(((ee, Me) => ee + ("text" === Me.content.kind ? (0, Qe.d)(Me.content.text) : Me.chars)), 0);
            (0, Qe.g)(Ee.text, ee).forEach(((ee, Me) => {
              Me > 0 && Be.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), ee.length > 0 && Be[Be.length - 1].items.push({
                content: {
                  ...Ee,
                  text: ee
                },
                chars: ee.length,
                size: {
                  x: 0,
                  width: 0
                }
              })
            }))
          }
          let fe = Fe.d.VERTICAL_PADDING / 2;
          for (const Ee of Be) {
            if (0 === Ee.items.length) continue;
            const {
              width: ee,
              height: Be,
              sizes: Ne
            } = (0, Fe.e)(Ee.items.map((ee => ee.content)), Me, Pe);
            Ee.items.forEach(((ee, Me) => {
              ee.size = Ne[Me]
            })), Ee.width = ee, Ee.height = Be, Ee.y = fe, fe += Be + Fe.d.LINE_SPACING
          }
          return Be
        }(Be.content, Me, Pe);
      let Ee = 0,
        Ne = Fe.d.VERTICAL_PADDING,
        ge = 0;
      for (const Qe of fe) {
        Ee = Math.max(Ee, Qe.width + 2 * Fe.d.HORIZONTAL_PADDING), Ne += Qe.height + Fe.d.LINE_SPACING;
        for (const ee of Qe.items) ge += ee.chars
      }
      const Ue = "string" === typeof Be.backgroundColor ? Be.backgroundColor : "#22283b";
      return {
        width: Ee,
        height: Ne,
        chars: ge,
        draw: (ee, Me) => {
          const Be = [];
          if (ee.fillStyle = Ue, ee.fillRect(0, 0, Ee, Ne), null === Me)
            for (const Ee of fe) Ee.items.length > 0 && (0, Fe.l)(Ee.items.map((ee => ee.content)), 0, Ee.y, Ee.height, ee, Pe, Be);
          else {
            let Ee = 0;
            for (const Ne of fe)
              for (const fe of Ne.items) {
                if (Ee >= Me) break;
                const Qe = "text" === fe.content.kind ? {
                  ...fe.content,
                  text: fe.content.text.substring(0, Me - Ee)
                } : fe.content;
                (0, Fe.k)(Qe, fe.size.x, Ne.y, Ne.height, ee, Pe, Be, fe.size.width), Ee += fe.chars
              }
          }(0, Fe.j)(Be, ee)
        }
      }
    }
    var Ue = Pe(38454),
      Ke = Pe(38526);
    const ke = 256,
      ie = 1024,
      de = {
        width: 1,
        height: 7 / 8
      };
    var me = Pe(5826);
    const Oe = {
      leaderboard: ""
    };
    var Re = Pe(38531);
    const ue = {
        Nametag: 1,
        MultilineText: 2,
        Board: 3,
        Leaderboard: 4
      },
      Ze = 2048,
      Se = 256,
      re = 10,
      Ie = 4,
      De = 65536,
      be = new TextDecoder;
    let ve = Re.q,
      ne = -1;
    const Ae = new Map,
      ae = new Map;
    let oe = 0;
    const we = new TextEncoder;

    function Je(ee, Me) {
      const Pe = we.encode(JSON.stringify(Me)),
        Be = new Uint8Array(Pe.length + 1);
      return Be[0] = ee, Be.set(Pe, 1), Be
    }
    const Xe = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        KQ: null,
        hideNameSeed: null
      },
      le = [Je(ue.Nametag, Xe), Je(ue.Nametag, {
        ...Xe,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), Je(ue.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...Be.e.map(((ee, Me) => Je(ue.Board, {
        shared: {
          text: "Ag",
          textSize: Me
        },
        w: 0,
        h: 0
      })))];

    function Ge(ee) {
      Re.m.load().then((() => {
        if (ee()) return;
        const Me = (0, Ne.f)(1, 1, {
          willReadFrequently: !0
        });
        var Pe;
        Me && (Pe = Me.canvas, le.map((ee => xe(ee, Pe))))
      }))
    }
    let Ve = Re.u;

    function ye() {
      Ae.clear(), ae.clear()
    }

    function Le(ee, Me) {
      const Pe = ee.get(Me);
      return void 0 !== Pe && (ee.delete(Me), ee.set(Me, Pe)), Pe
    }

    function Ce(ee, Me, Pe) {
      ee.set(Me, Pe), ee.size > Se && ee.delete(ee.keys().next().value)
    }

    function We(ee, Me, Pe) {
      if (ee === ue.Nametag) {
        let ee = Le(Ae, Me);
        return void 0 === ee && (ee = (0, Ue.d)(JSON.parse(Me), Pe, ve), Ce(Ae, Me, ee)), ee
      }
      if (ee === ue.MultilineText) {
        var fe;
        const ee = JSON.parse(Me),
          Be = JSON.stringify(null !== (fe = ee.box) && void 0 !== fe ? fe : null),
          Ee = "number" === typeof ee.shown ? ee.shown : null;
        let Ne = Le(ae, Be);
        void 0 === Ne && (Ne = ge(ee.box, Pe, ve), Ce(ae, Be, Ne));
        const Qe = null === Ee ? null : Math.min(Math.max(0, Math.floor(Ee)), Ne.chars),
          Fe = Ne;
        return {
          width: Fe.width,
          height: Fe.height,
          draw: ee => {
            Fe.draw(ee, Qe)
          }
        }
      }
      if (ee === ue.Board) return function(ee, Me) {
        var Pe;
        if (!Me.canSeePlayerWrittenText) return null;
        const {
          shared: fe,
          w: Ee = 0,
          h: Ne = 0
        } = ee, Qe = !Ee;
        let Fe;
        if (Qe) {
          var ge, Ue;
          Fe = null !== (ge = null === fe || void 0 === fe || null === (Ue = fe.text) || void 0 === Ue ? void 0 : Ue.toString()) && void 0 !== ge ? ge : ""
        } else {
          if ("string" !== typeof(null === fe || void 0 === fe ? void 0 : fe.text)) return null;
          Fe = fe.text
        }
        if ("" === Fe.trim()) return null;
        const me = null !== (Pe = null === fe || void 0 === fe ? void 0 : fe.textSize) && void 0 !== Pe ? Pe : 0,
          Oe = Be.e[me].ingameFontSize;
        let Re = de,
          ue = ke;
        Qe || (Fe = (0, Be.n)(Fe, me, Ee, Ne), Re = (0, Be.x)(Ee, Ne), ue = Math.min(ke, ie / Math.max(Re.width, Re.height)));
        const Ze = Math.round(ue * Re.width),
          Se = Math.round(ue * Re.height),
          re = ue / ke;
        return {
          width: Ze,
          height: Se,
          draw: ee => {
            Ke.e.fontSize = Oe * re, Ke.e.fontWeight = "bold", Ke.e.font = "'Jetbrains Mono', monospace", Ke.e.drawText(ee, Fe, 0, (-10 - 7 * me) * re, Ze, Se)
          }
        }
      }(JSON.parse(Me), ve);
      if (ee === ue.Leaderboard) return function(ee, Me, Pe) {
        var Be;
        const fe = (0, me.m)(ee.opts, Oe),
          Ee = (0, me.i)(fe, Pe),
          Ne = {
            top: (0, me.k)(fe, (0, me.q)(ee.top)),
            around: null !== (Be = ee.around) && void 0 !== Be ? Be : null,
            showPlayerText: Me.canSeePlayerWrittenText,
            localPlayerDbId: Me.localPlayerDbId
          };
        return {
          width: Ee.pixelWidth,
          height: Ee.pixelHeight,
          draw: ee => {
            const {
              a: Me,
              d: Pe
            } = ee.getTransform();
            (0, me.e)(ee, Math.round(Ee.pixelWidth * Me), Math.round(Ee.pixelHeight * Pe), Ee, fe, Ne)
          }
        }
      }(JSON.parse(Me), ve, Ze);
      throw new Error(`unknown text plane kind ${ee}`)
    }

    function Ye(ee, Me) {
      oe < re && (oe++, console.warn(`[bloxd-wasm-client] ${ee}`, Me))
    }
    const Te = 2 ** Math.floor(Math.log2(Ze));

    function xe(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (ee.length < 2) return [0, 0];
        const Fe = (0, Ne.d)(Me);
        if (!Fe) return [0, 0];
        const ge = Ve();
        ge !== ne && (ne = ge, ye());
        const [Ue] = ee, Ke = be.decode(ee.subarray(1));
        Ue !== ue.Board && Ue !== ue.Leaderboard || !ve.canSeePlayerWrittenText || ve.glyphsShown(Ke);
        const ke = Ue === ue.Leaderboard && (0, Ee.o)("boards") ? performance.now() : null;
        let ie;
        Fe.save();
        try {
          ie = We(Ue, Ke, Fe)
        } finally {
          Fe.restore()
        }
        if (null === ie || !(ie.width > 0 && ie.height > 0)) return [0, 0];
        const de = Math.min(1, Ze / ie.width, Ze / ie.height),
          me = ee => Be ? function(ee) {
            const Me = 2 ** Math.ceil(Math.log2(ee));
            return Math.min(Te, Me - ee > ee - Me / 2 ? Me / 2 : Me)
          }(ee) : Math.min(Ze, Math.ceil(ee * de)),
          [Oe, Re] = [me(ie.width), me(ie.height)];
        ! function(ee, Me, Pe, Be, fe) {
          const Ee = Math.max(ee.width, Pe),
            Ne = Math.max(ee.height, Be),
            Qe = fe || Ee * Ne > Math.max(Ie * Pe * Be, De),
            [Fe, ge] = Qe ? [Pe, Be] : [Ee, Ne];
          Fe === ee.width && ge === ee.height ? Me.clearRect(0, 0, Fe, ge) : (ee.width = Fe, ee.height = ge)
        }(Me, Fe, Oe, Re, Pe), Fe.save();
        try {
          const [ee, Me] = Be ? [Oe / ie.width, Re / ie.height] : [de, de];
          1 === ee && 1 === Me || Fe.scale(ee, Me), ie.draw(Fe)
        } finally {
          Fe.restore()
        }
        if (null !== ke) try {
          (0, fe.i)(Ke, Oe, Re, performance.now() - ke)
        } catch (Qe) {
          Ye("could not count a leaderboard raster", Qe)
        }
        return [Oe, Re]
      } catch (Qe) {
        Ye("could not raster a text plane", Qe);
        try {
          Me.width = 1
        } catch {}
        return [0, 0]
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);