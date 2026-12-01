export const id = 97;
export const ids = [97];
export const modules = {
  5976: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => br,
      f: () => kr,
      h: () => yr,
      k: () => Cr,
      o: () => qr,
      r: () => Br
    });
    var pr = tr(1516),
      sr = tr(5979);
    const Kr = "skyblock_hub";

    function Cr() {
      var rr;
      const Lr = (0, pr.b)();
      return Lr.gameNameWithVariation !== Kr || null === Lr.websocketUrl ? null : `${Lr.websocketUrl} ${null!==(rr=Lr.lobbyName)&&void 0!==rr?rr:""}`
    }
    const br = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      kr = "other",
      Sr = new Map;
    let Rr = null,
      Nr = new Map;

    function yr() {
      Sr.clear(), Rr = null
    }

    function qr(rr, Lr, tr, pr) {
      var Kr, yr;
      const qr = Cr();
      if (null === qr) return;
      qr !== Rr && (Sr.clear(), Rr = qr);
      const Br = (0, sr.j)(rr, {}),
        ar = "string" === typeof Br.opts ? Br.opts : null,
        er = "string" === typeof Br.top ? Br.top : null,
        Zr = JSON.stringify(null !== (Kr = Br.around) && void 0 !== Kr ? Kr : null),
        vr = function(rr) {
          var Lr;
          const tr = null === (Lr = (0, sr.j)(rr, null)) || void 0 === Lr ? void 0 : Lr.leaderboard;
          return "string" === typeof tr ? tr : ""
        }(ar),
        wr = null !== (yr = br.get(vr)) && void 0 !== yr ? yr : kr;
      let xr = Nr.get(wr);
      void 0 === xr && (xr = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, Nr.set(wr, xr)), xr.rasters++, xr.pixels += Lr * tr, xr.ms += pr;
      const jr = Sr.get(vr);
      void 0 === jr ? xr.first++ : jr.text === rr ? xr.same++ : jr.top !== er ? xr.top++ : jr.around !== Zr ? xr.around++ : xr.opts++, Sr.set(vr, {
        text: rr,
        top: er,
        around: Zr
      })
    }

    function Br() {
      const rr = Nr;
      return Nr = new Map, rr
    }
  },
  38248: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => br,
      g: () => Cr
    });
    var pr = tr(4853);
    let sr = null,
      Kr = null;

    function Cr() {
      return Kr ??= tr.e(258).then((() => tr(38116))).then((rr => {
        let {
          ITEM_SPRITES: Lr,
          ITEM_SPRITES_WITHOUT_FILE: tr,
          ITEM_FILES_WITHOUT_SPRITE: Kr
        } = rr;
        sr = function(rr, Lr, tr) {
          const sr = new Set,
            Kr = (0, pr.u)(Lr);
          let Cr = 0;
          for (const [pr, br] of rr.entries()) pr === Kr[Cr] ? Cr++ : sr.add(br);
          if ("" !== tr)
            for (const br of tr.split(pr.q)) sr.add(br);
          return sr
        }(Lr.split(pr.q), tr, Kr)
      }), (rr => {
        throw Kr = null, rr
      })), Kr
    }

    function br(rr) {
      var Lr, tr;
      return null !== (Lr = null === (tr = sr) || void 0 === tr ? void 0 : tr.has(rr)) && void 0 !== Lr && Lr
    }
  },
  38235: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Rr,
      e: () => kr,
      h: () => br,
      k: () => Sr
    });
    var pr = tr(2252);
    let sr = null,
      Kr = 0;
    const Cr = new Set;

    function br() {
      return sr
    }

    function kr() {
      return Kr
    }

    function Sr(rr) {
      sr = rr, Kr++, (0, pr.e)();
      for (const Lr of Cr) Lr()
    }

    function Rr(rr) {
      Cr.add(rr)
    }
  },
  38242: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr,
      e: () => br
    });
    var pr = tr(38248);
    let sr = null,
      Kr = null;

    function Cr() {
      return sr ??= tr.e(78).then((() => tr(43802))).catch((rr => {
        throw sr = null, rr
      })), sr
    }

    function br() {
      return Kr ??= Promise.all([Cr(), (0, pr.g)()]).then((rr => {
        let [Lr] = rr;
        return Lr
      }), (rr => {
        throw Kr = null, rr
      })), Kr
    }
  },
  38156: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => jr
    });
    var pr = tr(5598),
      sr = tr(1407),
      Kr = tr(655),
      Cr = tr(2361),
      br = tr(38162),
      kr = tr(38150);
    const Sr = 10,
      Rr = 3,
      Nr = 3,
      yr = [{
        healthFraction: .25,
        colour: "#ff0000"
      }, {
        healthFraction: .5,
        colour: "#ffaa00"
      }, {
        healthFraction: 1,
        colour: "#00ff00"
      }],
      qr = 64,
      Br = 69;

    function ar(rr) {
      return "object" !== typeof rr || null === rr || Array.isArray(rr) ? void 0 : rr
    }
    const er = new Set(pr.e);

    function Zr(rr, Lr) {
      return "string" === typeof rr ? (0, kr.r)(rr, Lr) : Lr
    }

    function vr(rr) {
      return Zr(rr.width, Rr)
    }

    function wr(rr, Lr) {
      var tr;
      const pr = null !== (tr = rr.applyTo) && void 0 !== tr ? tr : "both";
      return "both" === pr || pr === Lr
    }

    function xr(rr) {
      const Lr = vr(rr);
      return "glow" === rr.style ? Lr * Nr : Math.ceil(Lr / 2) + 1
    }

    function jr(rr, Lr, tr) {
      var pr, Rr;
      const jr = null !== (pr = ar(rr.info)) && void 0 !== pr ? pr : {},
        gr = "string" === typeof rr.name ? rr.name : "",
        cr = jr.subtitle;
      if (Array.isArray(jr.content) && 0 === jr.content.length && !(Array.isArray(cr) && cr.length > 0)) return null;
      const lr = "number" === typeof rr.hideNameSeed ? rr.hideNameSeed : null,
        fr = "" === gr || !0 === rr.mesh ? gr : (0, sr.c)(gr, !tr.canSeeRealPlayerNames, lr);
      if (!fr && !jr.content) return null;
      const ur = "string" === typeof rr.colour ? rr.colour : "default",
        Hr = Object.hasOwn(Kr.z, ur) ? Kr.z[ur] : void 0,
        Er = jr.content ? (0, kr.h)(jr.content, kr.d.DEFAULT_FONT_SIZE, tr, Hr) : [{
          kind: "text",
          text: fr,
          size: kr.d.DEFAULT_FONT_SIZE,
          colour: Hr
        }],
        Yr = [],
        Fr = "boolean" === typeof rr.player ? rr.player : Array.isArray(rr.ranks),
        ir = Fr ? (0, br.i)(jr.backgroundColor) : null;
      ir && Yr.push({
        kind: "rank",
        rank: ir
      });
      for (const sr of Array.isArray(rr.ranks) ? rr.ranks : []) {
        const rr = (0, kr.u)(sr);
        null !== rr && void 0 !== rr && rr.nameTag && rr.visible && Yr.push({
          kind: "rank",
          rank: rr
        })
      }
      Yr.push(...Er);
      const nr = Fr && "" !== gr ? tr.socialBadge(gr) : null;
      null !== nr && Yr.push({
        kind: "rank",
        rank: Cr.k[nr]
      }), "number" === typeof rr.gb && Yr.push({
        kind: "text",
        text: ` ${rr.gb}m`,
        size: kr.d.DEFAULT_FONT_SIZE,
        colour: "#cef3ff"
      });
      const Dr = cr ? (0, kr.h)(cr, kr.d.DEFAULT_SUBTITLE_FONT_SIZE, tr) : null,
        Tr = "string" === typeof jr.backgroundColor ? jr.backgroundColor : "#22283b",
        Jr = "string" === typeof jr.subtitleBackgroundColor ? jr.subtitleBackgroundColor : "#1a1e2d",
        Wr = ar(jr.healthbar),
        Pr = ar(jr.border),
        or = Array.isArray(rr.effects) ? rr.effects.filter((rr => "string" === typeof rr && er.has(rr))) : [],
        Or = "number" === typeof rr.health ? Math.max(0, Math.min(1, rr.health)) : null,
        Ar = (0, kr.e)(Yr, Lr, tr),
        dr = (0, kr.e)(null !== Dr && void 0 !== Dr ? Dr : [], Lr, tr),
        Ir = {
          width: kr.d.EFFECT_ICON_SIZE * or.length,
          height: or.length > 0 ? kr.d.EFFECT_ICON_SIZE : 0
        },
        Xr = Pr && wr(Pr, "nametag") ? xr(Pr) : 0,
        Mr = Zr(null === Wr || void 0 === Wr ? void 0 : Wr.height, Sr),
        hr = Pr && wr(Pr, "healthbar") ? xr(Pr) : 0,
        mr = "never" === (null !== (Rr = null === Wr || void 0 === Wr ? void 0 : Wr.display) && void 0 !== Rr ? Rr : "onDamage") ? 0 : Mr + hr,
        Gr = Math.max(Ir.height, Xr),
        Qr = Math.max(kr.d.VERTICAL_PADDING, mr, Xr);
      let Vr = Math.max(Ar.width, dr.width, Ir.width);
      if (Pr) {
        const rr = xr(Pr) + kr.d.HORIZONTAL_PADDING / 2;
        Vr = Math.max(Vr, Math.max(Ar.width, dr.width) + kr.d.HORIZONTAL_PADDING + 2 * rr)
      }
      const zr = Ar.height + dr.height + Gr + Qr,
        Ur = Ar.width + kr.d.HORIZONTAL_PADDING,
        rL = dr.width + kr.d.HORIZONTAL_PADDING,
        LL = Math.max(Ur, rL),
        tL = (Vr - LL) / 2,
        pL = Math.max(Ir.height, Xr);
      return {
        width: Vr,
        height: zr,
        draw: rr => {
          const Lr = [];
          if (rr.fillStyle = Tr, rr.fillRect(tL, pL, LL, Ar.height), (0, kr.o)(Yr, (Vr - Ur) / 2 + kr.d.HORIZONTAL_PADDING / 2, pL, Ar.height, rr, tr, Lr), Dr) {
            const pr = pL + Ar.height;
            rr.fillStyle = Jr, rr.fillRect(tL, pr, LL, dr.height), (0, kr.o)(Dr, (Vr - rL) / 2 + kr.d.HORIZONTAL_PADDING / 2, pr, dr.height, rr, tr, Lr)
          }
          let pr = null;
          if (null !== Or) {
            const Lr = zr - Mr - hr;
            null !== Wr && void 0 !== Wr && Wr.backgroundColour && (rr.fillStyle = Wr.backgroundColour, rr.fillRect(tL, Lr, LL, Mr)), rr.fillStyle = function(rr, Lr) {
              const tr = null === rr || void 0 === rr ? void 0 : rr.foregroundColour;
              if ("string" === typeof tr) return tr;
              const pr = [...Array.isArray(tr) && tr.length > 0 ? tr : yr].sort(((rr, Lr) => rr.healthFraction - Lr.healthFraction)),
                sr = pr.find((rr => Lr <= rr.healthFraction));
              return (null !== sr && void 0 !== sr ? sr : pr[pr.length - 1]).colour
            }(Wr, Or), rr.fillRect(tL, Lr, Math.round(LL * Or), Mr), pr = {
              x: tL,
              y: Lr,
              width: LL,
              height: Mr
            }
          }
          if (Pr) {
            const Lr = [];
            wr(Pr, "nametag") && Lr.push({
              x: tL,
              y: pL,
              width: LL,
              height: Ar.height + (Dr ? dr.height : 0)
            }), pr && wr(Pr, "healthbar") && Lr.push(pr), Lr.length > 0 && function(rr, Lr, tr) {
              const pr = vr(Lr),
                sr = pr / 2,
                Kr = rr => rr.width > 0 && rr.height > 0,
                Cr = tr.map((rr => ({
                  x: rr.x + sr,
                  y: rr.y + sr,
                  width: rr.width - pr,
                  height: rr.height - pr
                }))).filter(Kr);
              if (0 === Cr.length) return;
              const br = Lr => {
                const tr = Lr.filter(Kr);
                if (0 !== tr.length) {
                  rr.beginPath();
                  for (const Lr of tr) rr.rect(Lr.x, Lr.y, Lr.width, Lr.height);
                  rr.stroke()
                }
              };
              if (rr.save(), rr.strokeStyle = Lr.colour, rr.lineWidth = pr, rr.lineJoin = "round", "glow" === Lr.style) rr.shadowColor = Lr.colour, rr.shadowBlur = pr * Nr, br(Cr), br(Cr);
              else if ("double" === Lr.style) {
                br(Cr);
                const rr = pr + 2;
                br(Cr.map((Lr => ({
                  x: Lr.x + rr,
                  y: Lr.y + rr,
                  width: Lr.width - 2 * rr,
                  height: Lr.height - 2 * rr
                }))))
              } else br(Cr);
              rr.restore()
            }(rr, Pr, Lr)
          }(0, kr.i)(Lr, rr);
          for (let sr = 0; sr < or.length; sr++) {
            const Lr = tr.effectImage(or[sr]);
            Lr && (rr.imageSmoothingEnabled = !1, rr.drawImage(Lr, 5 + Br * sr, 5, qr, qr))
          }
        }
      }
    }
  },
  38150: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br,
      e: () => jr,
      h: () => er,
      i: () => lr,
      k: () => cr,
      o: () => gr,
      r: () => yr,
      u: () => Br
    });
    var pr = tr(655),
      sr = tr(375),
      Kr = tr(2377),
      Cr = tr(38154);
    const br = {
        DEFAULT_FONT_SIZE: 47,
        DEFAULT_SUBTITLE_FONT_SIZE: 30,
        HORIZONTAL_PADDING: 30,
        VERTICAL_PADDING: 22,
        TEXT_SHADOW_WIDTH: 2,
        LINE_SPACING: 8,
        EFFECT_ICON_SIZE: 70
      },
      kr = 41,
      Sr = br.DEFAULT_FONT_SIZE + br.VERTICAL_PADDING / 2;

    function Rr(rr) {
      return `bolder ${rr}px 'Jetbrains Mono'`
    }

    function Nr(rr) {
      return "object" === typeof rr && null !== rr
    }

    function yr(rr, Lr) {
      const tr = "number" === typeof rr ? rr : "string" === typeof rr ? Number(rr.replace("px", "")) : NaN;
      return Number.isFinite(tr) && tr > 0 ? tr : Lr
    }

    function qr(rr) {
      return Nr(rr) ? rr : void 0
    }

    function Br(rr) {
      const Lr = "number" === typeof rr ? pr.A[rr] : rr;
      return "string" === typeof Lr && Object.hasOwn(pr.n, Lr) ? pr.n[Lr] : void 0
    }

    function ar(rr, Lr) {
      return "string" === typeof rr ? rr : Nr(rr) ? "string" === typeof rr.translationKey ? Lr.translate(rr.translationKey, rr.params).map((rr => "string" === typeof rr ? rr : rr.icon)).join("") : "string" === typeof rr.entityName ? Lr.shownPlayerName(rr.entityName) : "" : void 0 === rr || null === rr ? "" : String(rr)
    }

    function er(rr, Lr, tr, pr) {
      if (!Array.isArray(rr)) return [];
      const Kr = [];
      for (const Sr of rr) {
        var Cr, kr;
        if (Nr(Sr) && "chatTag" in Sr) {
          Kr.push({
            kind: "rank",
            rank: Sr
          });
          continue
        }
        if (Nr(Sr) && "icon" in Sr && !("mainRGB" in Sr)) {
          const rr = qr(Sr.style);
          Kr.push({
            kind: "icon",
            icon: String(Sr.icon),
            size: yr(null === rr || void 0 === rr ? void 0 : rr.fontSize, br.DEFAULT_FONT_SIZE),
            colour: (0, sr.Tb)(rr)
          });
          continue
        }
        if (Nr(Sr) && (0, sr.ub)(Sr)) {
          Kr.push({
            kind: "text",
            text: "",
            size: Lr,
            colour: pr
          });
          continue
        }
        let rr, Rr;
        Nr(Sr) && (0, sr.tb)(Sr) ? (rr = tr.keyBindingText(String(Sr.action)), Rr = qr(Sr.style)) : Nr(Sr) && "str" in Sr ? (rr = Sr.str, Rr = qr(Sr.style)) : rr = Sr;
        const Br = yr(null === (Cr = Rr) || void 0 === Cr ? void 0 : Cr.fontSize, Lr),
          er = null !== (kr = (0, sr.Tb)(Rr)) && void 0 !== kr ? kr : pr;
        if (Nr(rr) && "string" === typeof rr.translationKey) {
          const Lr = tr.translate(rr.translationKey, rr.params);
          if (Lr.some((rr => "string" !== typeof rr))) {
            for (const rr of Lr) Kr.push("string" === typeof rr ? {
              kind: "text",
              text: rr,
              size: Br,
              colour: er
            } : {
              kind: "icon",
              icon: rr.icon,
              size: Br
            });
            continue
          }
        }
        Kr.push({
          kind: "text",
          text: ar(rr, tr),
          size: Br,
          colour: er
        })
      }
      return Kr
    }

    function Zr(rr) {
      return void 0 !== rr && "rank" !== rr.kind
    }

    function vr(rr, Lr) {
      const tr = Zr(rr),
        pr = Zr(Lr);
      return void 0 === rr && !pr || !tr && void 0 === Lr ? 0 : tr !== pr ? .5 * br.HORIZONTAL_PADDING : 0
    }

    function wr(rr) {
      return "rank" === rr.kind ? br.DEFAULT_FONT_SIZE : rr.size
    }

    function xr(rr, Lr, tr) {
      return "icon" === rr.kind ? rr.size : "rank" === rr.kind ? rr.rank.icon === pr.t ? Sr * Kr.d : function(rr, Lr) {
        const tr = Lr.rankIcon(rr.rank.icon);
        return tr ? kr * (tr.width / tr.height) : kr
      }(rr, tr) + br.HORIZONTAL_PADDING : (tr.glyphsShown(rr.text), Lr.font = Rr(rr.size), Lr.measureText(rr.text).width)
    }

    function jr(rr, Lr, tr) {
      if (0 === rr.length) return {
        width: 0,
        height: 0,
        sizes: []
      };
      let pr = 0;
      for (const Cr of rr) pr = Math.max(pr, wr(Cr));
      const sr = [];
      let Kr = vr(void 0, rr[0]);
      for (let Cr = 0; Cr < rr.length; Cr++) {
        const pr = Kr;
        Kr += xr(rr[Cr], Lr, tr), Kr += vr(rr[Cr], rr[Cr + 1]), sr.push({
          x: pr,
          width: Kr - pr
        })
      }
      return {
        width: Kr,
        height: pr + br.VERTICAL_PADDING,
        sizes: sr
      }
    }

    function gr(rr, Lr, tr, pr, sr, Kr, Cr) {
      Lr += vr(void 0, rr[0]);
      for (let br = 0; br < rr.length; br++) {
        const kr = cr(rr[br], Lr, tr, pr, sr, Kr, Cr);
        Lr += 0 === kr ? 0 : kr + vr(rr[br], rr[br + 1])
      }
    }

    function cr(rr, Lr, tr, sr, Nr, yr, qr, Br) {
      var ar;
      if ("icon" === rr.kind) {
        const pr = (0, Cr.f)(rr.icon);
        var er;
        if (pr) return function(rr, Lr, tr, pr, sr, Kr) {
          const Cr = pr / Math.max(rr.width, rr.height);
          fr(Kr, new Path2D(rr.path), Lr + (pr - rr.width * Cr) / 2, tr + (pr - rr.height * Cr) / 2, Cr, sr, "black")
        }(pr, Lr, tr + br.VERTICAL_PADDING / 2, rr.size, null !== (er = rr.colour) && void 0 !== er ? er : "white", Nr), rr.size;
        const sr = yr.iconImage(rr.icon);
        return sr && qr.push({
          image: sr,
          x: Lr,
          y: tr + br.VERTICAL_PADDING / 2,
          size: rr.size
        }), rr.size
      }
      if ("rank" === rr.kind) {
        const Cr = null !== Br && void 0 !== Br ? Br : xr(rr, Nr, yr);
        return function(rr, Lr, tr, sr, Cr, br, Rr) {
          var Nr, yr;
          const {
            rank: qr
          } = rr;
          if (qr.icon === pr.t) return void(0, Kr.g)(br, Lr, tr + (Cr - Sr) / 2, Sr);
          br.fillStyle = qr.mainRGB, br.fillRect(Lr, tr, sr, Cr);
          const Br = Rr.rankIcon(qr.icon);
          if (!Br) return;
          const ar = kr / Br.height,
            er = Lr + (sr - Br.width * ar) / 2,
            Zr = tr + (Cr - kr) / 2;
          fr(br, new Path2D(Br.path), er, Zr, ar, (null === (Nr = qr.nameTag) || void 0 === Nr ? void 0 : Nr.iconRGB) || "white", (null === (yr = qr.nameTag) || void 0 === yr ? void 0 : yr.iconShadowRGB) || "black")
        }(rr, Lr, tr, Cr, sr, Nr, yr), Cr
      }
      if (0 === rr.text.length) return 0;
      const Zr = Rr(rr.size);
      Nr.font = Zr;
      const vr = null !== Br && void 0 !== Br ? Br : Nr.measureText(rr.text).width;
      return function(rr, Lr, tr, pr, sr, Kr) {
        const Cr = br.TEXT_SHADOW_WIDTH;
        Kr.font = pr, Kr.fillStyle = "black";
        for (const br of [-1, 1])
          for (const pr of [-1, 1]) Kr.fillText(rr, Lr + Cr * br, tr + Cr * pr);
        Kr.fillStyle = sr, Kr.fillText(rr, Lr, tr)
      }(rr.text, Lr, tr + sr - br.VERTICAL_PADDING + 5, Zr, null !== (ar = rr.colour) && void 0 !== ar ? ar : "white", Nr), vr
    }

    function lr(rr, Lr) {
      for (const {
          image: tr,
          x: pr,
          y: sr,
          size: Kr
        }
        of rr) Lr.imageSmoothingEnabled = !1, Lr.drawImage(tr, pr, sr, Kr, Kr)
    }

    function fr(rr, Lr, tr, pr, sr, Kr, Cr) {
      const kr = br.TEXT_SHADOW_WIDTH;
      for (const br of [-1, 1])
        for (const Kr of [-1, 1]) ur(rr, Lr, tr + kr * br, pr + kr * Kr, sr, Cr);
      ur(rr, Lr, tr, pr, sr, Kr)
    }

    function ur(rr, Lr, tr, pr, sr, Kr) {
      rr.save(), rr.translate(tr, pr), rr.scale(sr, sr), rr.fillStyle = Kr, rr.fill(Lr), rr.restore()
    }
  },
  38232: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Qr,
      i: () => tL,
      j: () => Xr,
      n: () => hr,
      q: () => mr,
      t: () => Gr,
      v: () => KL,
      y: () => Mr,
      z: () => dr
    });
    var pr = tr(5598),
      sr = tr(5618),
      Kr = tr(35955),
      Cr = tr(4846),
      br = tr(4839),
      kr = tr(1571),
      Sr = tr(38138),
      Rr = tr(107),
      Nr = tr(1399),
      yr = tr(38162),
      qr = tr(38235),
      Br = tr(38242),
      ar = tr(9587),
      er = tr(9021),
      Zr = tr(9198),
      vr = tr(9290),
      wr = tr(9423),
      xr = tr(9444),
      jr = tr(9455),
      gr = tr(38154);
    const cr = {
        youtube: ar.f,
        "person-military-pointing": er.e,
        sparkle: Zr.e,
        user: vr.f,
        wifi: wr.faWifi,
        wrench: xr.h,
        zap: jr.h,
        ...yr.e
      },
      lr = new Map(Object.entries(cr).map((rr => {
        let [Lr, tr] = rr;
        return [Lr, (0, gr.b)(tr)]
      })));
    let fr = !1;
    const ur = new Set;
    var Hr = tr(38250);
    const Er = "Jetbrains Mono",
      Yr = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
      Fr = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02D9,U+02DB,U+02DD,U+02F3,U+02F7,U+0300-0303,U+0306-0307,U+0309-030C,U+030F,U+0312,U+031B,U+0323,U+0325-0328,U+0336-0338,U+0374-0375,U+037E,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03CF,U+03D5-03D7,U+0401-040C,U+040E-044F,U+0451-045C,U+045E-045F,U+0490-0493,U+049A-049B,U+04A2-04A3,U+04AE-04B1,U+04B6-04B7,U+04BA-04BB,U+04D8-04D9,U+04DC-04DF,U+04E4-04E9,U+04F4-04F5,U+0AEA,U+1E80-1E85,U+1E9E,U+1EA0-1EF9,U+2070,U+2074-207A,U+207C,U+2080-2089,U+20AB,U+20AE,U+20B4,U+20BD,U+20BF,U+2102,U+210D,U+2113,U+2115-2116,U+2119-211A,U+211D,U+2124,U+212E,U+2140,U+218A-218B,U+2194-2199,U+219D-219E,U+21A0,U+21A2-21A3,U+21A5-21A7,U+21A9-21AA,U+21AD,U+21BE,U+21C9,U+21D0-21D4,U+21DB,U+21DE-21DF,U+21E5,U+21E7-21E8,U+21EA,U+2200-220C,U+220E-2211,U+2213,U+2218-221A,U+221E,U+2223-2225,U+2227-222B,U+2234-2239,U+223C,U+223E,U+2243,U+2245,U+2247,U+2249,U+224B,U+224D,U+2254,U+2257,U+225F-2265,U+226A-2273,U+227A-227C,U+2282-2289,U+228E-2299,U+229B-22A5,U+22B4,U+22B8,U+22BB-22BD,U+22C2-22C4,U+22C6,U+22C8-22CA,U+22CE,U+22D0,U+22E2,U+22EE-22F1,U+2302-2305,U+2308-230B,U+2318,U+231C-231F,U+2324-2326,U+2328,U+232B,U+2336-237A,U+2389-238B,U+2395,U+239B-23AD,U+23CE,U+23FB-23FE,U+2400-2421,U+2423-2424,U+2500-25A1,U+25AA-25AB,U+25B2-25CC,U+25CE-25CF,U+25D4-25D5,U+25E6-25EB,U+25EF,U+25F6,U+266D,U+266F,U+2687,U+26A0,U+2715,U+2717,U+2736,U+276E-2771,U+2794,U+279C-279E,U+27C5-27C6,U+27DC,U+27E6-27EB,U+27F5-27F7,U+2916,U+294A,U+2987-2988,U+2A00,U+2A05-2A06,U+2B58,U+E0A0-E0A2,U+E0B0-E0B3,U+FE62,U+FF5B,U+FF5D,U+16910,U+1D538-1D539,U+1D53B-1D53E,U+1D540-1D544,U+1D546,U+1D54A-1D550,U+1D552-1D56B";

    function ir(rr) {
      return rr.split(",").map((rr => {
        const [Lr, tr = Lr] = rr.slice(2).split("-");
        return [parseInt(Lr, 16), parseInt(tr, 16)]
      }))
    }
    const nr = {
        latin: ir(Yr),
        rest: ir(Fr)
      },
      Dr = new RegExp(`[${nr.rest.map((rr=>{let[Lr,tr]=rr;return`\\u{${Lr.toString(16)}}-\\u{${tr.toString(16)}}`})).join("")}]`, "u");

    function Tr(rr) {
      return Lr => {
        console.warn(`[bloxd-wasm-client] the text font's ${rr} file did not load`, Lr)
      }
    }
    const Jr = 397,
      Wr = 1,
      Pr = {
        translate: rr => [rr],
        keyBindingText: rr => rr,
        socialBadge: () => null,
        hiddenNames: {},
        loadsFontRest: !1
      };
    let or = null,
      Or = 0,
      Ar = "none";

    function dr() {
      return Or
    }
    const Ir = new Set;

    function Xr(rr) {
      return Ir.add(rr), () => {
        Ir.delete(rr)
      }
    }

    function Mr() {
      Or++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? Ar = "all" : "none" === Ar && (Ar = "notBoards");
      for (const rr of Ir) rr()
    }(0, yr.l)((() => {
      Mr(!1)
    })), (0, kr.r)((() => {
      (function() {
        const rr = fr;
        return fr = !1, rr
      })() && Mr(!1)
    }));
    const hr = new class {
      constructor(rr) {
        this.loaded = rr, this.latin = null, this.rest = null, this.restWanted = !1
      }
      load() {
        if (null === this.latin) {
          this.latin = new FontFace(Er, `url(${(0,Hr.d)()}) format("woff2")`, {
            unicodeRange: Yr
          }).load().then((rr => {
            document.fonts.add(rr), this.loaded()
          }), Tr("Latin"));
          const rr = new FontFace(Er, `url(${(0,Hr.g)()}) format("woff2")`, {
            unicodeRange: Fr,
            display: "swap"
          });
          document.fonts.add(rr), rr.loaded.then((() => {
            this.loaded()
          }), Tr("rest")), this.rest = rr, this.restWanted && rr.load()
        }
        return this.latin
      }
      loadRest() {
        var rr;
        this.restWanted || (this.restWanted = !0, null === (rr = this.rest) || void 0 === rr || rr.load())
      }
      async untilLoadedFor(rr) {
        await this.load(), this.loadFor(rr), await document.fonts.load(`16px '${Er}'`, rr).catch((Lr => {
          console.warn("[bloxd-wasm-client] the text font did not load for", rr, Lr)
        }))
      }
      loadFor(rr) {
        !this.restWanted && Dr.test(rr) && this.loadRest()
      }
    }(Mr);

    function mr(rr) {
      Object.assign(Pr, rr), Pr.loadsFontRest && hr.loadRest(), Mr(!1)
    }

    function Gr(rr) {
      rr !== or && (or = rr, Mr())
    }

    function Qr(rr) {
      if ("none" === Ar || null === rr) return;
      rr(Jr, "all" === Ar ? 0 : Wr, new Uint8Array(0)) && (Ar = "none")
    }
    const Vr = new Map,
      zr = new Map;

    function Ur(rr, Lr, tr) {
      var pr;
      const sr = tr ? `${rr}#${tr.join(",")}` : rr,
        Kr = Vr.get(sr);
      if (Kr) return Kr.image;
      const Cr = {
        image: null !== (pr = zr.get(sr)) && void 0 !== pr ? pr : null
      };
      return Vr.set(sr, Cr), Lr().then((async rr => {
        if (null === rr) return null;
        const Lr = new Image;
        Lr.crossOrigin = "anonymous", Lr.src = rr, await Lr.decode();
        const pr = await createImageBitmap(Lr);
        if (!tr) return pr;
        try {
          return function(rr, Lr) {
            let [tr, pr, sr] = Lr;
            const Kr = (0, Sr.g)(rr.width, rr.height),
              {
                canvas: Cr
              } = Kr;
            return Kr.drawImage(rr, 0, 0), Kr.globalCompositeOperation = "multiply", Kr.fillStyle = `rgb(${tr}, ${pr}, ${sr})`, Kr.fillRect(0, 0, Cr.width, Cr.height), Kr.globalCompositeOperation = "destination-in", Kr.drawImage(rr, 0, 0), Cr
          }(pr, tr)
        } finally {
          pr.close()
        }
      })).then((rr => {
        Vr.get(sr) === Cr && zr.delete(sr), rr !== Cr.image && (Cr.image = rr, Mr(!1))
      }), (Lr => {
        console.warn(`[bloxd-wasm-client] text icon ${rr} did not load`, Lr), Vr.get(sr) === Cr && (Vr.delete(sr), zr.delete(sr), null !== Cr.image && Mr(!1))
      })), Cr.image
    }(0, qr.d)((() => {
      zr.clear();
      for (const [rr, {
          image: Lr
        }] of Vr) null !== Lr && zr.set(rr, Lr);
      Vr.clear(), Mr(!1)
    }));
    const rL = new Set(pr.e),
      LL = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);

    function tL() {
      (0, Br.e)().catch((() => {}))
    }

    function pL(rr) {
      return rL.has(rr) ? Ur(`icon:${rr}`, (async () => {
        var Lr, tr;
        return null !== (Lr = null === (tr = (0, qr.h)()) || void 0 === tr ? void 0 : tr.textureUrl(rr)) && void 0 !== Lr ? Lr : (await (0, Br.b)()).ingameIconUrl(rr)
      })) : null
    }
    let sL = "unasked";
    const KL = {
      get canSeeRealPlayerNames() {
        return Rr.featureFlags.canSeeRealPlayerNames
      },
      get canSeePlayerWrittenText() {
        return Rr.featureFlags.canSeePlayerWrittenText
      },
      get localPlayerDbId() {
        return or
      },
      shownPlayerName: rr => (0, Nr.e)(rr, Pr.hiddenNames),
      translate: (rr, Lr) => {
        const tr = "object" === typeof Lr && null !== Lr ? Lr : void 0;
        return Pr.translate(rr, (0, Nr.i)(tr, Pr.hiddenNames))
      },
      keyBindingText: rr => Pr.keyBindingText(rr),
      socialBadge: rr => Pr.socialBadge(rr, Pr.hiddenNames),
      iconImage: function(rr) {
        if (rL.has(rr)) return pL(rr);
        if ("unasked" === sL && (sL = "loading", (0, br.f)().then((() => {
            sL = "in", Mr(!1)
          }), (rr => {
            sL = "failed", console.warn("[bloxd-wasm-client] the item sprite table did not load, so text item icons stay blank", rr)
          }))), "in" !== sL) return null;
        const Lr = (0, Cr.c)(rr),
          tr = void 0 === Lr ? void 0 : (0, Kr.itemTypeNameOf)(Lr);
        if ("Gun" === tr) return null;
        const pr = (0, br.e)(rr),
          kr = void 0 !== tr && LL.has(tr);
        if (kr && void 0 === pr) return null;
        const Sr = void 0 !== Lr && "GrayscaleArmour" === (0, Kr.itemTypeOf)(Lr) || Object.hasOwn(sr.e, rr),
          Rr = null !== pr && void 0 !== pr ? pr : rr;
        return Ur(kr ? `block:${Rr}` : `item:${Rr}`, (async () => {
          var rr, Lr;
          const tr = (0, qr.h)(),
            pr = await (0, Br.e)();
          return null !== (rr = null !== (Lr = null === tr || void 0 === tr ? void 0 : tr.textureUrl(Rr)) && void 0 !== Lr ? Lr : pr.itemSpriteUrl(Rr)) && void 0 !== rr ? rr : kr ? null : pr.notFoundUrl()
        }), Sr ? (0, sr.g)(rr) : void 0)
      },
      effectImage: pL,
      rankIcon: function(rr) {
        const Lr = lr.get(rr);
        if (Lr) return Lr;
        const tr = (0, kr.e)(rr, (0, kr.g)(rr));
        if (!tr) return (0, kr.f)("brands") && (0, kr.f)("solid") ? ur.has(rr) || (ur.add(rr), console.warn(`[bloxd-wasm-client] unknown rank icon "${rr}": not in the bundled Font Awesome subset, so its tag draws no icon`)) : fr = !0, null;
        const pr = (0, gr.b)(tr);
        return lr.set(rr, pr), pr
      },
      glyphsShown: rr => {
        hr.loadFor(rr)
      }
    }
  },
  38132: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => vr,
      e: () => Ir,
      f: () => ir,
      i: () => Tr
    });
    var pr = tr(38227),
      sr = tr(5976),
      Kr = tr(4217),
      Cr = tr(38138),
      br = tr(38147),
      kr = tr(38150);

    function Sr(rr, Lr, tr) {
      const pr = "object" === typeof rr && null !== rr ? rr : {},
        sr = function(rr, Lr, tr) {
          if (!Array.isArray(rr) || 0 === rr.length) return [];
          const pr = [{
            width: 0,
            height: 0,
            y: 0,
            items: []
          }];
          for (const Kr of (0, kr.h)(rr, kr.d.DEFAULT_FONT_SIZE, tr)) {
            if ("text" !== Kr.kind) {
              pr[pr.length - 1].items.push({
                content: Kr,
                chars: 1,
                size: {
                  x: 0,
                  width: 0
                }
              });
              continue
            }
            if (0 === Kr.text.length) continue;
            const rr = pr[pr.length - 1].items.reduce(((rr, Lr) => rr + ("text" === Lr.content.kind ? (0, br.c)(Lr.content.text) : Lr.chars)), 0);
            (0, br.f)(Kr.text, rr).forEach(((rr, Lr) => {
              Lr > 0 && pr.push({
                width: 0,
                height: 0,
                y: 0,
                items: []
              }), rr.length > 0 && pr[pr.length - 1].items.push({
                content: {
                  ...Kr,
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
          let sr = kr.d.VERTICAL_PADDING / 2;
          for (const Kr of pr) {
            if (0 === Kr.items.length) continue;
            const {
              width: rr,
              height: pr,
              sizes: Cr
            } = (0, kr.e)(Kr.items.map((rr => rr.content)), Lr, tr);
            Kr.items.forEach(((rr, Lr) => {
              rr.size = Cr[Lr]
            })), Kr.width = rr, Kr.height = pr, Kr.y = sr, sr += pr + kr.d.LINE_SPACING
          }
          return pr
        }(pr.content, Lr, tr);
      let Kr = 0,
        Cr = kr.d.VERTICAL_PADDING,
        Sr = 0;
      for (const br of sr) {
        Kr = Math.max(Kr, br.width + 2 * kr.d.HORIZONTAL_PADDING), Cr += br.height + kr.d.LINE_SPACING;
        for (const rr of br.items) Sr += rr.chars
      }
      const Rr = "string" === typeof pr.backgroundColor ? pr.backgroundColor : "#22283b";
      return {
        width: Kr,
        height: Cr,
        chars: Sr,
        draw: (rr, Lr) => {
          const pr = [];
          if (rr.fillStyle = Rr, rr.fillRect(0, 0, Kr, Cr), null === Lr)
            for (const Kr of sr) Kr.items.length > 0 && (0, kr.o)(Kr.items.map((rr => rr.content)), 0, Kr.y, Kr.height, rr, tr, pr);
          else {
            let Kr = 0;
            for (const Cr of sr)
              for (const sr of Cr.items) {
                if (Kr >= Lr) break;
                const br = "text" === sr.content.kind ? {
                  ...sr.content,
                  text: sr.content.text.substring(0, Lr - Kr)
                } : sr.content;
                (0, kr.k)(br, sr.size.x, Cr.y, Cr.height, rr, tr, pr, sr.size.width), Kr += sr.chars
              }
          }(0, kr.i)(pr, rr)
        }
      }
    }
    var Rr = tr(38156),
      Nr = tr(38221);
    const yr = 256,
      qr = 1024,
      Br = {
        width: 1,
        height: 7 / 8
      };
    var ar = tr(5979);
    const er = {
      leaderboard: ""
    };
    var Zr = tr(38232);
    const vr = {
        Nametag: 1,
        MultilineText: 2,
        Board: 3,
        Leaderboard: 4
      },
      wr = 2048,
      xr = 256,
      jr = 10,
      gr = 4,
      cr = 65536,
      lr = new TextDecoder;
    let fr = Zr.v,
      ur = -1;
    const Hr = new Map,
      Er = new Map;
    let Yr = 0;
    const Fr = new TextEncoder;

    function ir(rr, Lr) {
      const tr = Fr.encode(JSON.stringify(Lr)),
        pr = new Uint8Array(tr.length + 1);
      return pr[0] = rr, pr.set(tr, 1), pr
    }
    const nr = {
        name: "Ag",
        info: null,
        colour: "default",
        ranks: [],
        effects: [],
        health: .5,
        gb: null,
        hideNameSeed: null
      },
      Dr = [ir(vr.Nametag, nr), ir(vr.Nametag, {
        ...nr,
        info: {
          content: [{
            str: "Ag"
          }],
          subtitle: ["Ag"]
        }
      }), ir(vr.MultilineText, {
        box: {
          content: ["Ag"]
        },
        shown: null
      }), ...pr.d.map(((rr, Lr) => ir(vr.Board, {
        shared: {
          text: "Ag",
          textSize: Lr
        },
        w: 0,
        h: 0
      })))];

    function Tr(rr) {
      Zr.n.load().then((() => {
        if (rr()) return;
        const Lr = (0, Cr.g)(1, 1, {
          willReadFrequently: !0
        });
        var tr;
        Lr && (tr = Lr.canvas, Dr.map((rr => Ir(rr, tr))))
      }))
    }
    let Jr = Zr.z;

    function Wr() {
      Hr.clear(), Er.clear()
    }

    function Pr(rr, Lr) {
      const tr = rr.get(Lr);
      return void 0 !== tr && (rr.delete(Lr), rr.set(Lr, tr)), tr
    }

    function or(rr, Lr, tr) {
      rr.set(Lr, tr), rr.size > xr && rr.delete(rr.keys().next().value)
    }

    function Or(rr, Lr, tr) {
      if (rr === vr.Nametag) {
        let rr = Pr(Hr, Lr);
        return void 0 === rr && (rr = (0, Rr.e)(JSON.parse(Lr), tr, fr), or(Hr, Lr, rr)), rr
      }
      if (rr === vr.MultilineText) {
        var sr;
        const rr = JSON.parse(Lr),
          pr = JSON.stringify(null !== (sr = rr.box) && void 0 !== sr ? sr : null),
          Kr = "number" === typeof rr.shown ? rr.shown : null;
        let Cr = Pr(Er, pr);
        void 0 === Cr && (Cr = Sr(rr.box, tr, fr), or(Er, pr, Cr));
        const br = null === Kr ? null : Math.min(Math.max(0, Math.floor(Kr)), Cr.chars),
          kr = Cr;
        return {
          width: kr.width,
          height: kr.height,
          draw: rr => {
            kr.draw(rr, br)
          }
        }
      }
      if (rr === vr.Board) return function(rr, Lr) {
        var tr;
        if (!Lr.canSeePlayerWrittenText) return null;
        const {
          shared: sr,
          w: Kr = 0,
          h: Cr = 0
        } = rr, br = !Kr;
        let kr;
        if (br) {
          var Sr, Rr;
          kr = null !== (Sr = null === sr || void 0 === sr || null === (Rr = sr.text) || void 0 === Rr ? void 0 : Rr.toString()) && void 0 !== Sr ? Sr : ""
        } else {
          if ("string" !== typeof(null === sr || void 0 === sr ? void 0 : sr.text)) return null;
          kr = sr.text
        }
        if ("" === kr.trim()) return null;
        const ar = null !== (tr = null === sr || void 0 === sr ? void 0 : sr.textSize) && void 0 !== tr ? tr : 0,
          er = pr.d[ar].ingameFontSize;
        let Zr = Br,
          vr = yr;
        br || (kr = (0, pr.q)(kr, ar, Kr, Cr), Zr = (0, pr.v)(Kr, Cr), vr = Math.min(yr, qr / Math.max(Zr.width, Zr.height)));
        const wr = Math.round(vr * Zr.width),
          xr = Math.round(vr * Zr.height),
          jr = vr / yr;
        return {
          width: wr,
          height: xr,
          draw: rr => {
            Nr.d.fontSize = er * jr, Nr.d.fontWeight = "bold", Nr.d.font = "'Jetbrains Mono', monospace", Nr.d.drawText(rr, kr, 0, (-10 - 7 * ar) * jr, wr, xr)
          }
        }
      }(JSON.parse(Lr), fr);
      if (rr === vr.Leaderboard) return function(rr, Lr, tr) {
        var pr;
        const sr = (0, ar.j)(rr.opts, er),
          Kr = (0, ar.f)(sr, tr),
          Cr = {
            top: (0, ar.h)(sr, (0, ar.k)(rr.top)),
            around: null !== (pr = rr.around) && void 0 !== pr ? pr : null,
            showPlayerText: Lr.canSeePlayerWrittenText,
            localPlayerDbId: Lr.localPlayerDbId
          };
        return {
          width: Kr.pixelWidth,
          height: Kr.pixelHeight,
          draw: rr => {
            const {
              a: Lr,
              d: tr
            } = rr.getTransform();
            (0, ar.d)(rr, Math.round(Kr.pixelWidth * Lr), Math.round(Kr.pixelHeight * tr), Kr, sr, Cr)
          }
        }
      }(JSON.parse(Lr), fr, wr);
      throw new Error(`unknown text plane kind ${rr}`)
    }

    function Ar(rr, Lr) {
      Yr < jr && (Yr++, console.warn(`[bloxd-wasm-client] ${rr}`, Lr))
    }
    const dr = 2 ** Math.floor(Math.log2(wr));

    function Ir(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      try {
        if (rr.length < 2) return [0, 0];
        const kr = (0, Cr.d)(Lr);
        if (!kr) return [0, 0];
        const Sr = Jr();
        Sr !== ur && (ur = Sr, Wr());
        const [Rr] = rr, Nr = lr.decode(rr.subarray(1));
        Rr !== vr.Board && Rr !== vr.Leaderboard || !fr.canSeePlayerWrittenText || fr.glyphsShown(Nr);
        const yr = Rr === vr.Leaderboard && (0, Kr.t)("boards") ? performance.now() : null;
        let qr;
        kr.save();
        try {
          qr = Or(Rr, Nr, kr)
        } finally {
          kr.restore()
        }
        if (null === qr || !(qr.width > 0 && qr.height > 0)) return [0, 0];
        const Br = Math.min(1, wr / qr.width, wr / qr.height),
          ar = rr => pr ? function(rr) {
            const Lr = 2 ** Math.ceil(Math.log2(rr));
            return Math.min(dr, Lr - rr > rr - Lr / 2 ? Lr / 2 : Lr)
          }(rr) : Math.min(wr, Math.ceil(rr * Br)),
          [er, Zr] = [ar(qr.width), ar(qr.height)];
        ! function(rr, Lr, tr, pr, sr) {
          const Kr = Math.max(rr.width, tr),
            Cr = Math.max(rr.height, pr),
            br = sr || Kr * Cr > Math.max(gr * tr * pr, cr),
            [kr, Sr] = br ? [tr, pr] : [Kr, Cr];
          kr === rr.width && Sr === rr.height ? Lr.clearRect(0, 0, kr, Sr) : (rr.width = kr, rr.height = Sr)
        }(Lr, kr, er, Zr, tr), kr.save();
        try {
          const [rr, Lr] = pr ? [er / qr.width, Zr / qr.height] : [Br, Br];
          1 === rr && 1 === Lr || kr.scale(rr, Lr), qr.draw(kr)
        } finally {
          kr.restore()
        }
        if (null !== yr) try {
          (0, sr.o)(Nr, er, Zr, performance.now() - yr)
        } catch (br) {
          Ar("could not count a leaderboard raster", br)
        }
        return [er, Zr]
      } catch (br) {
        Ar("could not raster a text plane", br);
        try {
          Lr.width = 1
        } catch {}
        return [0, 0]
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);