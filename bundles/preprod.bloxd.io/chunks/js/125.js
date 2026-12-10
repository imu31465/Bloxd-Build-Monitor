export const id = 125;
export const ids = [125];
export const modules = {
  39711: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => dr,
      d: () => Zr
    });
    var mr = or(5640);
    let xr = null,
      Vr = null;

    function Zr() {
      return Vr ??= or.e(273).then((() => or(39555))).then((rr => {
        let {
          ITEM_SPRITES: Wr,
          ITEM_SPRITES_WITHOUT_FILE: or,
          ITEM_FILES_WITHOUT_SPRITE: Vr
        } = rr;
        xr = function(rr, Wr, or) {
          const xr = new Set,
            Vr = (0, mr.A)(Wr);
          let Zr = 0;
          for (const [mr, dr] of rr.entries()) mr === Vr[Zr] ? Zr++ : xr.add(dr);
          if ("" !== or)
            for (const dr of or.split(mr.v)) xr.add(dr);
          return xr
        }(Wr.split(mr.v), or, Vr)
      }), (rr => {
        throw Vr = null, rr
      })), Vr
    }

    function dr(rr) {
      var Wr, or;
      return null !== (Wr = null === (or = xr) || void 0 === or ? void 0 : or.has(rr)) && void 0 !== Wr && Wr
    }
  },
  39624: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => lr,
      e: () => Ar,
      h: () => fr,
      k: () => wr
    });
    var mr = or(39632),
      xr = or(9184),
      Vr = or(9276),
      Zr = or(39639),
      dr = or(39642),
      Rr = or(39649),
      gr = or(9618),
      Xr = or(9740),
      nr = or(39654),
      Sr = or(9939),
      Er = or(9029),
      Br = or(10191),
      Nr = or(39662),
      Ur = or(39664),
      zr = or(10218),
      Dr = or(39666),
      pr = or(39668),
      Kr = or(423);
    const Lr = {
        redTeam: Vr.g,
        blueTeam: Ur.h,
        greenTeam: pr.f,
        yellowTeam: zr.c,
        cyanTeam: Rr.c,
        whiteTeam: Er.faPlus,
        pinkTeam: Xr.g,
        grayTeam: nr.f,
        blackTeam: Nr.e,
        orangeTeam: Dr.d,
        lilacTeam: Zr.d,
        purpleTeam: Sr.h,
        magentaTeam: dr.e,
        brownTeam: mr.g,
        limeTeam: xr.faBolt,
        lightGrayTeam: gr.g,
        lightBlueTeam: Br.f
      },
      lr = Object.fromEntries(Object.values(Lr).map((rr => [Qr(rr), rr])));

    function Qr(rr) {
      return `team-${rr.iconName}`
    }
    const Fr = new Map;
    for (const [Or, kr] of Object.entries(Lr)) {
      const rr = Qr(kr),
        Wr = Kr.E[Or];
      Wr && Fr.set(Wr.toLowerCase(), {
        icon: rr,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let ar = !1;
    const Cr = new Set;

    function Ar(rr) {
      if (rr !== ar) {
        ar = rr;
        for (const rr of Cr) rr()
      }
    }

    function fr(rr) {
      var Wr;
      return "string" === typeof rr && ar && null !== (Wr = Fr.get(rr.toLowerCase())) && void 0 !== Wr ? Wr : null
    }

    function wr(rr) {
      return Cr.add(rr), () => {
        Cr.delete(rr)
      }
    }
  },
  39614: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr,
      i: () => Zr
    });
    var mr = or(10315);

    function xr(rr) {
      const [Wr, or, , , mr] = rr.icon;
      return {
        width: Wr,
        height: or,
        path: "string" === typeof mr ? mr : mr.join(" ")
      }
    }
    const Vr = new Map([
      ["trophy", xr(mr.e)]
    ]);

    function Zr(rr) {
      var Wr;
      return null !== (Wr = Vr.get(rr)) && void 0 !== Wr ? Wr : null
    }
  },
  39686: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Xr,
      e: () => Rr,
      f: () => dr,
      j: () => gr
    });
    var mr = or(2336);
    let xr = null,
      Vr = 0;
    const Zr = new Set;

    function dr() {
      return xr
    }

    function Rr() {
      return Vr
    }

    function gr(rr) {
      xr = rr, Vr++, (0, mr.d)();
      for (const Wr of Zr) Wr()
    }

    function Xr(rr) {
      Zr.add(rr)
    }
  },
  39705: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      e: () => dr
    });
    var mr = or(39711);
    let xr = null,
      Vr = null;

    function Zr() {
      return xr ??= or.e(84).then((() => or(43476))).catch((rr => {
        throw xr = null, rr
      })), xr
    }

    function dr() {
      return Vr ??= Promise.all([Zr(), (0, mr.d)()]).then((rr => {
        let [Wr] = rr;
        return Wr
      }), (rr => {
        throw Vr = null, rr
      })), Vr
    }
  },
  39619: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Lr
    });
    var mr = or(7047),
      xr = or(1398),
      Vr = or(682),
      Zr = or(2389),
      dr = or(39624),
      Rr = or(39612);
    const gr = 10,
      Xr = 3,
      nr = 3,
      Sr = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      Er = 64,
      Br = 69;

    function Nr(rr) {
      return "object" !== typeof rr || null === rr || Array.isArray(rr) ? void 0 : rr
    }
    const Ur = new Set(mr.e);

    function zr(rr, Wr) {
      return "string" === typeof rr ? (0, Rr.o)(rr, Wr) : Wr
    }

    function Dr(rr) {
      return zr(rr.width, Xr)
    }

    function pr(rr, Wr) {
      var or;
      const mr = null !== (or = rr.applyTo) && void 0 !== or ? or : "both";
      return "both" === mr || mr === Wr
    }

    function Kr(rr) {
      const Wr = Dr(rr);
      return "glow" === rr.style ? Wr * nr : Math.ceil(Wr / 2) + 1
    }

    function Lr(rr, Wr, or) {
      var mr, Xr;
      const Lr = null !== (mr = Nr(rr.info)) && void 0 !== mr ? mr : {},
        lr = "string" === typeof rr.name ? rr.name : "",
        Qr = Lr.subtitle;
      if (Array.isArray(Lr.content) && 0 === Lr.content.length && !(Array.isArray(Qr) && Qr.length > 0)) return null;
      const Fr = "number" === typeof rr.hideNameSeed ? rr.hideNameSeed : null,
        ar = "" === lr || !0 === rr.mesh ? lr : (0, xr.d)(lr, !or.canSeeRealPlayerNames, Fr);
      if (!ar && !Lr.content) return null;
      const Cr = "string" === typeof rr.colour ? rr.colour : "default",
        Ar = Object.hasOwn(Vr.y, Cr) ? Vr.y[Cr] : void 0,
        fr = Lr.content ? (0, Rr.e)(Lr.content, Rr.b.DEFAULT_FONT_SIZE, or, Ar) : [{
          kind: "text",
          text: ar,
          size: Rr.b.DEFAULT_FONT_SIZE,
          colour: Ar
        }],
        wr = [],
        Or = "boolean" === typeof rr.player ? rr.player : Array.isArray(rr.ranks),
        kr = Or ? (0, dr.h)(Lr.backgroundColor) : null;
      kr && wr.push({
        kind: "rank",
        rank: kr
      });
      for (const xr of Array.isArray(rr.ranks) ? rr.ranks : []) {
        const rr = (0, Rr.r)(xr);
        null !== rr && void 0 !== rr && rr.nameTag && rr.visible && wr.push({
          kind: "rank",
          rank: rr
        })
      }
      wr.push(...fr);
      const hr = Or && "" !== lr ? or.socialBadge(lr) : null;
      null !== hr && wr.push({
        kind: "rank",
        rank: Zr.i[hr]
      }), "number" === typeof rr.Cg && wr.push({
        kind: "text",
        text: ` ${rr.Cg}m`,
        size: Rr.b.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const cr = Qr ? (0, Rr.e)(Qr, Rr.b.DEFAULT_SUBTITLE_FONT_SIZE, or) : null,
        br = "string" === typeof Lr.backgroundColor ? Lr.backgroundColor : "#22283b",
        Gr = "string" === typeof Lr.subtitleBackgroundColor ? Lr.subtitleBackgroundColor : "#1a1e2d",
        tr = Nr(Lr.healthbar),
        er = Nr(Lr.border),
        Ir = Array.isArray(rr.effects) ? rr.effects.filter((rr => "string" === typeof rr && Ur.has(rr))) : [],
        vr = "number" === typeof rr.health ? Math.max(0, Math.min(1, rr.health)) : null,
        Mr = (0, Rr.d)(wr, Wr, or),
        Jr = (0, Rr.d)(null !== cr && void 0 !== cr ? cr : [], Wr, or),
        qr = {
          width: Rr.b.EFFECT_ICON_SIZE * Ir.length,
          height: Ir.length > 0 ? Rr.b.EFFECT_ICON_SIZE : 0
        },
        Hr = er && pr(er, "nametag") ? Kr(er) : 0,
        ur = zr(null === tr || void 0 === tr ? void 0 : tr.height, gr),
        Tr = er && pr(er, "healthbar") ? Kr(er) : 0,
        Yr = "never" === (null !== (Xr = null === tr || void 0 === tr ? void 0 : tr.display) && void 0 !== Xr ? Xr : "onDamage") ? 0 : ur + Tr,
        sr = Math.max(qr.height, Hr),
        yr = Math.max(Rr.b.VERTICAL_PADDING, Yr, Hr);
      let ir = Math.max(Mr.width, Jr.width, qr.width);
      if (er) {
        const rr = Kr(er) + Rr.b.HORIZONTAL_PADDING / 2;
        ir = Math.max(ir, Math.max(Mr.width, Jr.width) + Rr.b.HORIZONTAL_PADDING + 2 * rr)
      }
      const Pr = Mr.height + Jr.height + sr + yr,
        jr = Mr.width + Rr.b.HORIZONTAL_PADDING,
        rW = Jr.width + Rr.b.HORIZONTAL_PADDING,
        WW = Math.max(jr, rW),
        oW = (ir - WW) / 2,
        mW = Math.max(qr.height, Hr);
      return {
        width: ir,
        height: Pr,
        draw: rr => {
          const Wr = [];
          if (rr.fillStyle = br, rr.fillRect(oW, mW, WW, Mr.height), (0, Rr.m)(wr, (ir - jr) / 2 + Rr.b.HORIZONTAL_PADDING / 2, mW, Mr.height, rr, or, Wr), cr) {
            const mr = mW + Mr.height;
            rr.fillStyle = Gr, rr.fillRect(oW, mr, WW, Jr.height), (0, Rr.m)(cr, (ir - rW) / 2 + Rr.b.HORIZONTAL_PADDING / 2, mr, Jr.height, rr, or, Wr)
          }
          let mr = null;
          if (null !== vr) {
            const Wr = Pr - ur - Tr;
            null !== tr && void 0 !== tr && tr.backgroundColour && (rr.fillStyle = tr.backgroundColour, rr.fillRect(oW, Wr, WW, ur)), rr.fillStyle = function(rr, Wr) {
              const or = null === rr || void 0 === rr ? void 0 : rr.foregroundColour;
              if ("string" === typeof or) return or;
              const mr = [...Array.isArray(or) && or.length > 0 ? or : Sr].sort(((rr, Wr) => rr.healthFraction - Wr.healthFraction)),
                xr = mr.find((rr => Wr <= rr.healthFraction));
              return (null !== xr && void 0 !== xr ? xr : mr[mr.length - 1]).colour
            }(tr, vr), rr.fillRect(oW, Wr, Math.round(WW * vr), ur), mr = {
              x: oW,
              y: Wr,
              width: WW,
              height: ur
            }
          }
          if (er) {
            const Wr = [];
            pr(er, "nametag") && Wr.push({
              x: oW,
              y: mW,
              width: WW,
              height: Mr.height + (cr ? Jr.height : 0)
            }), mr && pr(er, "healthbar") && Wr.push(mr), Wr.length > 0 && function(rr, Wr, or) {
              const mr = Dr(Wr),
                xr = mr / 2,
                Vr = rr => rr.width > 0 && rr.height > 0,
                Zr = or.map((rr => ({
                  x: rr.x + xr,
                  y: rr.y + xr,
                  width: rr.width - mr,
                  height: rr.height - mr
                }))).filter(Vr);
              if (0 === Zr.length) return;
              const dr = Wr => {
                const or = Wr.filter(Vr);
                if (0 !== or.length) {
                  rr.beginPath();
                  for (const Wr of or) rr.rect(Wr.x, Wr.y, Wr.width, Wr.height);
                  rr.stroke()
                }
              };
              if (rr.save(), rr.strokeStyle = Wr.colour, rr.lineWidth = mr, rr.lineJoin = "round", "glow" === Wr.style) rr.shadowColor = Wr.colour, rr.shadowBlur = mr * nr, dr(Zr), dr(Zr);
              else if ("double" === Wr.style) {
                dr(Zr);
                const rr = mr + 2;
                dr(Zr.map((Wr => ({
                  x: Wr.x + rr,
                  y: Wr.y + rr,
                  width: Wr.width - 2 * rr,
                  height: Wr.height - 2 * rr
                }))))
              } else dr(Zr);
              rr.restore()
            }(rr, er, Wr)
          }(0, Rr.h)(Wr, rr);
          for (let xr = 0; xr < Ir.length; xr++) {
            const Wr = or.effectImage(Ir[xr]);
            Wr && (rr.imageSmoothingEnabled = !1, rr.drawImage(Wr, 5 + Br * xr, 5, Er, Er))
          }
        }
      }
    }
  },
  39612: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => dr,
      d: () => Kr,
      e: () => Nr,
      h: () => Qr,
      i: () => lr,
      m: () => Lr,
      o: () => nr,
      r: () => Er
    });
    var mr = or(682),
      xr = or(412),
      Vr = or(2466),
      Zr = or(39614);
    const dr = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      Rr = 41;

    function gr(rr) {
      return `bolder ${rr}px 'Jetbrains Mono'`
    }

    function Xr(rr) {
      return "object" === typeof rr && null !== rr
    }

    function nr(rr, Wr) {
      const or = "number" === typeof rr ? rr : "string" === typeof rr ? Number(rr.replace("px", "")) : NaN;
      return Number.isFinite(or) && or > 0 ? or : Wr
    }

    function Sr(rr) {
      return Xr(rr) ? rr : void 0
    }

    function Er(rr) {
      const Wr = "number" === typeof rr ? mr.z[rr] : rr;
      return "string" === typeof Wr && Object.hasOwn(mr.k, Wr) ? mr.k[Wr] : void 0
    }

    function Br(rr, Wr) {
      return "string" === typeof rr ? rr : Xr(rr) ? "string" === typeof rr.translationKey ? Wr.translate(rr.translationKey, rr.params).map((rr => "string" === typeof rr ? rr : rr.icon)).join("") : "string" === typeof rr.entityName ? Wr.shownPlayerName(rr.entityName) : "" : void 0 === rr || null === rr ? "" : String(rr)
    }

    function Nr(rr, Wr, or, mr) {
      if (!Array.isArray(rr)) return [];
      const Vr = [];
      for (const gr of rr) {
        var Zr, Rr;
        if (Xr(gr) && "chatTag" in gr) {
          Vr.push({
            kind: "rank",
            rank: gr
          });
          continue
        }
        if (Xr(gr) && "icon" in gr && !("mainRGB" in gr)) {
          const rr = Sr(gr.style);
          Vr.push({
            kind: "icon",
            icon: String(gr.icon),
            size: nr(null === rr || void 0 === rr ? void 0 : rr.fontSize, dr.DEFAULT_FONT_SIZE),
            colour: (0, xr.Rb)(rr)
          });
          continue
        }
        if (Xr(gr) && (0, xr.kb)(gr)) {
          Vr.push({
            kind: "text",
            text: "",
            size: Wr,
            colour: mr
          });
          continue
        }
        let rr, Er;
        Xr(gr) && (0, xr.ib)(gr) ? (rr = or.keyBindingText(String(gr.action)), Er = Sr(gr.style)) : Xr(gr) && "str" in gr ? (rr = gr.str, Er = Sr(gr.style)) : rr = gr;
        const Nr = nr(null === (Zr = Er) || void 0 === Zr ? void 0 : Zr.fontSize, Wr),
          Ur = null !== (Rr = (0, xr.Rb)(Er)) && void 0 !== Rr ? Rr : mr;
        if (Xr(rr) && "string" === typeof rr.translationKey) {
          const Wr = or.translate(rr.translationKey, rr.params);
          if (Wr.some((rr => "string" !== typeof rr))) {
            for (const rr of Wr) Vr.push("string" === typeof rr ? {
              kind: "text",
              text: rr,
              size: Nr,
              colour: Ur
            } : {
              kind: "icon",
              icon: rr.icon,
              size: Nr
            });
            continue
          }
        }
        Vr.push({
          kind: "text",
          text: Br(rr, or),
          size: Nr,
          colour: Ur
        })
      }
      return Vr
    }

    function Ur(rr) {
      return void 0 !== rr && "rank" !== rr.kind
    }

    function zr(rr, Wr) {
      const or = Ur(rr),
        mr = Ur(Wr);
      return void 0 === rr && !mr || !or && void 0 === Wr ? 0 : or !== mr ? .5 * dr.HORIZONTAL_PADDING : 0
    }

    function Dr(rr) {
      return "rank" === rr.kind ? dr.DEFAULT_FONT_SIZE : rr.size
    }

    function pr(rr, Wr, or) {
      return "icon" === rr.kind ? rr.size : "rank" === rr.kind ? rr.rank.icon === mr.o ? Vr.e + dr.HORIZONTAL_PADDING : function(rr, Wr) {
        const or = Wr.rankIcon(rr.rank.icon);
        return or ? Rr * (or.width / or.height) : Rr
      }(rr, or) + dr.HORIZONTAL_PADDING : (or.glyphsShown(rr.text), Wr.font = gr(rr.size), Wr.measureText(rr.text).width)
    }

    function Kr(rr, Wr, or) {
      if (0 === rr.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let mr = 0;
      for (const Zr of rr) mr = Math.max(mr, Dr(Zr));
      const xr = [];
      let Vr = zr(void 0, rr[0]);
      for (let Zr = 0; Zr < rr.length; Zr++) {
        const mr = Vr;
        Vr += pr(rr[Zr], Wr, or), Vr += zr(rr[Zr], rr[Zr + 1]), xr.push({
          x: mr,
          width: Vr - mr
        })
      }
      return {
        width: Vr,
        height: mr + dr.VERTICAL_PADDING,
        sizes: xr
      }
    }

    function Lr(rr, Wr, or, mr, xr, Vr, Zr) {
      Wr += zr(void 0, rr[0]);
      for (let dr = 0; dr < rr.length; dr++) {
        const Rr = lr(rr[dr], Wr, or, mr, xr, Vr, Zr);
        Wr += 0 === Rr ? 0 : Rr + zr(rr[dr], rr[dr + 1])
      }
    }

    function lr(rr, Wr, or, xr, Xr, nr, Sr, Er) {
      var Br;
      if ("icon" === rr.kind) {
        const mr = (0, Zr.i)(rr.icon);
        var Nr;
        if (mr) return function(rr, Wr, or, mr, xr, Vr) {
          const Zr = mr / Math.max(rr.width, rr.height);
          Fr(Vr, new Path2D(rr.path), Wr + (mr - rr.width * Zr) / 2, or + (mr - rr.height * Zr) / 2, Zr, xr, "black")
        }(mr, Wr, or + dr.VERTICAL_PADDING / 2, rr.size, null !== (Nr = rr.colour) && void 0 !== Nr ? Nr : "white", Xr), rr.size;
        const xr = nr.iconImage(rr.icon);
        return xr && Sr.push({
          image: xr,
          x: Wr,
          y: or + dr.VERTICAL_PADDING / 2,
          size: rr.size
        }), rr.size
      }
      if ("rank" === rr.kind) {
        const Zr = null !== Er && void 0 !== Er ? Er : pr(rr, Xr, nr);
        return function(rr, Wr, or, xr, Zr, dr, gr) {
          var Xr, nr;
          const {
            rank: Sr
          } = rr;
          if (Sr.icon === mr.o) return void(0, Vr.j)(dr, Wr, or, xr, Zr, ((rr, Wr, or, mr, xr, Vr) => {
            Fr(dr, rr, Wr, or, mr, xr, Vr)
          }));
          dr.fillStyle = Sr.mainRGB, dr.fillRect(Wr, or, xr, Zr);
          const Er = gr.rankIcon(Sr.icon);
          if (!Er) return;
          const Br = Rr / Er.height,
            Nr = Wr + (xr - Er.width * Br) / 2,
            Ur = or + (Zr - Rr) / 2;
          Fr(dr, new Path2D(Er.path), Nr, Ur, Br, (null === (Xr = Sr.nameTag) || void 0 === Xr ? void 0 : Xr.iconRGB) || "white", (null === (nr = Sr.nameTag) || void 0 === nr ? void 0 : nr.iconShadowRGB) || "black")
        }(rr, Wr, or, Zr, xr, Xr, nr), Zr
      }
      if (0 === rr.text.length) return 0;
      const Ur = gr(rr.size);
      Xr.font = Ur;
      const zr = null !== Er && void 0 !== Er ? Er : Xr.measureText(rr.text).width;
      return function(rr, Wr, or, mr, xr, Vr) {
        const Zr = dr.TEXT_SHADOW_WIDTH;
        Vr.font = mr, Vr.fillStyle = "black";
        for (const dr of [-1, 1])
          for (const mr of [-1, 1]) Vr.fillText(rr, Wr + Zr * dr, or + Zr * mr);
        Vr.fillStyle = xr, Vr.fillText(rr, Wr, or)
      }(rr.text, Wr, or + xr - dr.VERTICAL_PADDING + 5, Ur, null !== (Br = rr.colour) && void 0 !== Br ? Br : "white", Xr), zr
    }

    function Qr(rr, Wr) {
      for (const {
          image: or,
          x: mr,
          y: xr,
          size: Vr
        }
        of rr) Wr.imageSmoothingEnabled = !1, Wr.drawImage(or, mr, xr, Vr, Vr)
    }

    function Fr(rr, Wr, or, mr, xr, Vr, Zr) {
      const Rr = dr.TEXT_SHADOW_WIDTH;
      for (const dr of [-1, 1])
        for (const Vr of [-1, 1]) ar(rr, Wr, or + Rr * dr, mr + Rr * Vr, xr, Zr);
      ar(rr, Wr, or, mr, xr, Vr)
    }

    function ar(rr, Wr, or, mr, xr, Vr) {
      rr.save(), rr.translate(or, mr), rr.scale(xr, xr), rr.fillStyle = Vr, rr.fill(Wr), rr.restore()
    }
  },
  39682: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => WW,
      f: () => dW,
      j: () => yr,
      m: () => Pr,
      o: () => jr,
      r: () => rW,
      v: () => XW,
      w: () => ir,
      x: () => Yr
    });
    var mr = or(7047),
      xr = or(39720),
      Vr = or(37416),
      Zr = or(5636),
      dr = or(5628),
      Rr = or(1659),
      gr = or(39610),
      Xr = or(103),
      nr = or(1392),
      Sr = or(39624),
      Er = or(39686),
      Br = or(423),
      Nr = or(39689);
    const Ur = "Jetbrains Mono",
      zr = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      Dr = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function pr(rr) {
      return rr.split(",").map((rr => {
        const [Wr, or = Wr] = rr.slice(2).split("-");
        return [parseInt(Wr, 16), parseInt(or, 16)]
      }))
    }
    const Kr = {
        latin: pr(zr),
        rest: pr(Dr)
      },
      Lr = new RegExp(`[${Kr.rest.map((rr=>{let[Wr,or]=rr;return`\\u{${Wr.toString(16)}}-\\u{${or.toString(16)}}`})).join("")}]`, "u");

    function lr(rr) {
      return Wr => {
        console.warn(`[bloxd-wasm-client] the text font's ${rr} file did not load`, Wr)
      }
    }
    const Qr = ["latin", "rest"];
    const Fr = new Set,
      ar = new Set;
    let Cr = !1;
    var Ar = or(39705),
      fr = or(10618),
      wr = or(10028),
      Or = or(10203),
      kr = or(10334),
      hr = or(10461),
      cr = or(10473),
      br = or(10489),
      Gr = or(39614);
    const tr = {
        youtube: fr.d,
        "person-military-pointing": wr.f,
        sparkle: Or.e,
        user: kr.e,
        wifi: hr.faWifi,
        wrench: cr.f,
        zap: br.i,
        ...Sr.d
      },
      er = new Map(Object.entries(tr).map((rr => {
        let [Wr, or] = rr;
        return [Wr, (0, Gr.e)(or)]
      })));
    let Ir = !1;
    const vr = new Set;
    const Mr = 397,
      Jr = 1,
      qr = {
        translate: rr => [rr],
        keyBindingText: rr => rr,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let Hr = null,
      ur = 0,
      Tr = "none";

    function Yr() {
      return ur
    }
    const sr = new Set;

    function yr(rr) {
      return sr.add(rr), () => {
        sr.delete(rr)
      }
    }

    function ir() {
      ur++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (Fr.clear(), ar.clear(), Cr = !1, Tr = "all") : "none" === Tr && (Tr = "notBoards");
      for (const rr of sr) rr()
    }(0, Sr.k)((() => {
      ir(!1)
    })), (0, Rr.s)((() => {
      (function() {
        const rr = Ir;
        return Ir = !1, rr
      })() && ir(!1)
    }));
    const Pr = new class {
      constructor(rr) {
        this.loaded = rr, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(Ur, `url(${(0,Nr.d)()}) format("woff2")`, {
            unicodeRange: zr
          }).load().then((rr => {
            document.fonts.add(rr), this.land("latin")
          }), lr("Latin"));
          const rr = new FontFace(Ur, `url(${(0,Nr.g)()}) format("woff2")`, {
            unicodeRange: Dr,
            display: "swap"
          });
          document.fonts.add(rr), rr.loaded.then((() => {
            this.land("rest")
          }), lr("rest")), this.rest = rr, this.restWanted && rr.load()
        }
        return this.latin
      }
      land(rr) {
        this.landed.add(rr), this.loaded(rr)
      }
      drawsWithout(rr, Wr) {
        return !this.landed.has(rr) && ("latin" === rr || Lr.test(Wr) || Wr.includes("\\u"))
      }
      loadRest() {
        var rr;
        this.restWanted || (this.restWanted = !0, null === (rr = this.rest) || void 0 === rr || rr.load())
      }
      async untilLoadedFor(rr) {
        await this.load(), this.loadFor(rr), await document.fonts.load(`16px '${Ur}'`, rr).catch((Wr => {
          console.warn("[bloxd-wasm-client] the text font did not load for", rr, Wr)
        }))
      }
      loadFor(rr) {
        !this.restWanted && Lr.test(rr) && this.loadRest()
      }
    }((rr => {
      ir(function(rr) {
        return Fr.has(rr)
      }(rr))
    }));

    function jr(rr) {
      Object.assign(qr, rr), qr.loadsFontRest && Pr.loadRest(), ir(!1)
    }

    function rW(rr) {
      if (rr === Hr) return;
      const Wr = Hr;
      Hr = rr,
        function(rr) {
          if (Cr) return !0;
          const Wr = rr.flatMap((rr => null === rr ? [] : [(0, Br.wc)(rr)]));
          for (const or of ar)
            for (const rr of Wr)
              if (or.includes(rr)) return !0;
          return !1
        }([Wr, rr]) && ir()
    }

    function WW(rr) {
      if ("none" === Tr || null === rr) return;
      rr(Mr, "all" === Tr ? 0 : Jr, new Uint8Array(0)) && (Tr = "none")
    }
    const oW = new Map,
      mW = new Map;

    function xW(rr, Wr, or) {
      var mr;
      const xr = or ? `${rr}#${or.join(",")}` : rr,
        Vr = oW.get(xr);
      if (Vr) return Vr.image;
      const Zr = {
        image: null !== (mr = mW.get(xr)) && void 0 !== mr ? mr : null
      };
      return oW.set(xr, Zr), Wr().then((async rr => {
        if (null === rr) return null;
        const Wr = new Image;
        Wr.crossOrigin = "anonymous", Wr.src = rr, await Wr.decode();
        const mr = await createImageBitmap(Wr);
        if (!or) return mr;
        try {
          return function(rr, Wr) {
            let [or, mr, xr] = Wr;
            const Vr = (0, gr.e)(rr.width, rr.height),
              {
                canvas: Zr
              } = Vr;
            return Vr.drawImage(rr, 0, 0), Vr.globalCompositeOperation = "multiply", Vr.fillStyle = `rgb(${or}, ${mr}, ${xr})`, Vr.fillRect(0, 0, Zr.width, Zr.height), Vr.globalCompositeOperation = "destination-in", Vr.drawImage(rr, 0, 0), Zr
          }(mr, or)
        } finally {
          mr.close()
        }
      })).then((rr => {
        oW.get(xr) === Zr && mW.delete(xr), rr !== Zr.image && (Zr.image = rr, ir(!1))
      }), (Wr => {
        console.warn(`[bloxd-wasm-client] text icon ${rr} did not load`, Wr), oW.get(xr) === Zr && (oW.delete(xr), mW.delete(xr), null !== Zr.image && ir(!1))
      })), Zr.image
    }(0, Er.b)((() => {
      mW.clear();
      for (const [rr, {
          image: Wr
        }] of oW) null !== Wr && mW.set(rr, Wr);
      oW.clear(), ir(!1)
    }));
    const VW = new Set(mr.e),
      ZW = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function dW() {
      (0, Ar.e)().catch((() => {}))
    }

    function RW(rr) {
      return VW.has(rr) ? xW(`icon:${rr}`, (async () => {
        var Wr, or;
        return null !== (Wr = null === (or = (0, Er.f)()) || void 0 === or ? void 0 : or.textureUrl(rr)) && void 0 !== Wr ? Wr : (await (0, Ar.d)()).ingameIconUrl(rr)
      })) : null
    }
    let gW = "unasked";
    const XW = {
      get canSeeRealPlayerNames() {
        return Xr.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return Xr.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return Hr
      },
      shownPlayerName: rr => (0, nr.e)(rr, qr.hiddenNames),
      translate: (rr, Wr) => {
        const or = "object" === typeof Wr && null !== Wr ? Wr : void 0;
        return qr.translate(rr, (0, nr.g)(or, qr.hiddenNames))
      },
      keyBindingText: rr => qr.keyBindingText(rr),
      socialBadge: rr => qr.socialBadge(rr, qr.hiddenNames),
      iconImage: function(rr) {
        if (VW.has(rr)) return RW(rr);
        if ("unasked" === gW && (gW = "loading", (0, dr.g)().then((() => {
            gW = "in", ir(!1)
          }), (rr => {
            gW = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", rr)
          }))), "in" !== gW) return null;
        const Wr = (0, Zr.e)(rr),
          or = void 0 === Wr ? void 0 : (0, Vr.itemTypeNameOf)(Wr);
        if ("Gun" === or) return null;
        const mr = (0, dr.d)(rr),
          Rr = void 0 !== or && ZW.has(or);
        if (Rr && void 0 === mr) return null;
        const gr = void 0 !== Wr && "GrayscaleArmour" === (0, Vr.itemTypeOf)(Wr) || Object.hasOwn(xr.d, rr),
          Xr = null !== mr && void 0 !== mr ? mr : rr;
        return xW(Rr ? `block:${Xr}` : `item:${Xr}`, (async () => {
          var rr, Wr;
          const or = (0, Er.f)(),
            mr = await (0, Ar.e)();
          return null !== (rr = null !== (Wr = null === or || void 0 === or ? void 0 : or.textureUrl(Xr)) && void 0 !== Wr ? Wr : mr.itemSpriteUrl(Xr)) && void 0 !== rr ? rr : Rr ? null : mr.notFoundUrl()
        }), gr ? (0, xr.f)(rr) : void 0)
      },
      effectImage: RW,
      rankIcon: function(rr) {
        const Wr = er.get(rr);
        if (Wr) return Wr;
        const or = (0, Rr.f)(rr, (0, Rr.m)(rr));
        if (!or) return (0, Rr.i)("brands") && (0, Rr.i)("solid") ? vr.has(rr) || (vr.add(rr), console.warn(`[bloxd-wasm-client] unknown rank icon "${rr}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : Ir = !0, null;
        const mr = (0, Gr.e)(or);
        return er.set(rr, mr), mr
      },
      glyphsShown: rr => {
        Pr.loadFor(rr)
      },
      boardDrawn: (rr, Wr) => {
        ! function(rr, Wr, or) {
          for (const mr of Qr) or.drawsWithout(mr, rr) && Fr.add(mr);
          !Wr || Cr || ar.has(rr) || (ar.add(rr), ar.size > 64 && (ar.clear(), Cr = !0))
        }(rr, Wr, Pr)
      }
    }
  },
  39720: (rr, Wr, or) => {
    function mr(rr) {
      let Wr = Vr[rr];
      const or = rr.split(" ");
      if (or.splice(or.length - 2, 2), or.length > 0) {
        const rr = or.join(" "),
          mr = xr[rr];
        mr && (Wr = mr)
      }
      return Wr
    }
    or.d(Wr, {
      d: () => Vr,
      f: () => mr
    });
    const xr = {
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
      Vr = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  7047: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr
    });
    const mr = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "Riding", "Bunny Hop", "FallDamage", "Feather Falling", "Thief", "X-Ray Vision", "Mining Yield", "Brain Rot", "Rested Damage", "Rested Haste", "Rested Speed", "Rested Farming Yield", "Rested Aura", "Blindness", "Pickpocketer", "Lifesteal", "Bounciness", "Air Walk", "Wall Climbing", "Thorns", "Poopy", "Glowing", "Night Vision", "Irradiated", "Draugr Knight Head", "Draugr Warper Head", "Magma Golem Head", "Mystery Fish", "Damage Enchantment", "Critical Damage Enchantment", "Attack Speed Enchantment", "Protection Enchantment", "Health Enchantment", "Health Regen Enchantment", "Stomp Damage Enchantment", "Knockback Resist Enchantment", "Arrow Speed Enchantment", "Arrow Damage Enchantment", "Quick Charge Enchantment", "Break Speed Enchantment", "Momentum Enchantment", "Mining Yield Enchantment", "Farming Yield Enchantment", "Mining Aura Enchantment", "Digging Aura Enchantment", "Lumber Aura Enchantment", "Farming Aura Enchantment", "Vertical Knockback Enchantment", "Horizontal Knockback Enchantment", "Firecracker Cooldown Enchantment", "Firecracker Boost Enchantment", "Gliding Speed Enchantment", "Self Yield", "Friends", "Riding Speed", "Feed Aura", "Double Poop", "Mob Slayer", "Rainbow Wool", "Pack Leader", "Max Health", "Poison Claws", "Mob Yield", "Antlers Bonus", "Health", "HealthShield", "Cross", "Friendship", "Dotted Friendship", "Hunger", "Empty Hunger", "Pixelated Heart", "Question Mark", "Trader Black", "Trader Blue", "Trader Piggy"]
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);