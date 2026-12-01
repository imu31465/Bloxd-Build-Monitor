export const id = 98;
export const ids = [98];
export const modules = {
  38221: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br
    });
    var pr = tr(1362);

    function sr(rr) {
      const Lr = /(\d*\.?\d+)px/.exec(rr);
      return Lr ? Number(Lr[1]) : null
    }

    function Kr(rr) {
      return rr.split(/[\s,]+/).pop()
    }
    let Cr = !1;
    const br = {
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
      drawText: function(rr, Lr, pr, br, kr, Sr) {
        if (kr <= 0 || Sr <= 0 || this.fontSize <= 0) return {
          height: 0
        };
        const {
          fontStyle: Rr,
          fontVariant: Nr,
          fontWeight: yr,
          fontSize: qr,
          font: Br
        } = this, ar = [Rr, Nr, yr, `${qr}px`, Br].filter(Boolean).join(" "), er = [
          [yr, `${qr}px`, Kr(Br)].filter(Boolean).join(" "), `${qr}px sans-serif`
        ], Zr = rr.font, vr = function(rr, Lr, tr) {
          for (const pr of Lr) {
            rr.font = pr;
            const Lr = sr(rr.font),
              Cr = Kr(pr);
            if (null !== Lr && Math.abs(Lr - tr) <= .5 && rr.font.toLowerCase().includes(Cr.toLowerCase())) return pr
          }
          return null
        }(rr, [ar, ...er], qr);
        vr !== ar && function(rr, Lr, pr) {
          Cr || (Cr = !0, Promise.resolve().then((() => tr(1446))).then((tr => {
            let {
              Xa: sr
            } = tr;
            sr(new Error("A canvas didn't take canvasTxt's font"), {
              font: rr,
              eN: Lr,
              drawnWith: null !== pr && void 0 !== pr ? pr : "the kept font, scaled"
            })
          })).catch((() => {})))
        }(ar, Zr, vr);
        const wr = sr(rr.font);
        if (null === vr && null !== wr && wr > 0) {
          const tr = qr / wr;
          rr.save();
          try {
            return rr.scale(tr, tr), {
              height: this.drawLines(rr, Lr, pr / tr, br / tr, kr / tr, Sr / tr, wr).height * tr
            }
          } finally {
            rr.restore()
          }
        }
        return this.drawLines(rr, Lr, pr, br, kr, Sr, qr)
      },
      drawLines: function(rr, Lr, tr, sr, Kr, Cr, br) {
        const kr = tr + Kr,
          Sr = sr + Cr;
        let Rr, Nr = sr + Cr / 2 + br / 2;
        "right" === this.align ? (Rr = kr, rr.textAlign = "right") : "left" === this.align ? (Rr = tr, rr.textAlign = "left") : (Rr = tr + Kr / 2, rr.textAlign = "center");
        for (const pr of Lr) {
          rr.measureText(pr).width >= Kr && (Lr = Lr.replace(pr, ""))
        }
        Lr = (0, pr.Q)(Lr);
        const yr = [],
          qr = Lr.split("\n"),
          Br = this.justify ? rr.measureText("\u200a").width : 0;
        qr.forEach((Lr => {
          let tr = rr.measureText(Lr).width;
          if (tr <= Kr) yr.push(Lr);
          else {
            let pr = Lr;
            const sr = Kr;
            let Cr, br, kr;
            for (tr = rr.measureText(pr).width; tr > sr;) {
              for (Cr = 0, br = 0, kr = ""; br < sr;) Cr++, kr = pr.substr(0, Cr), br = rr.measureText(kr).width;
              Cr--, kr = kr.substr(0, Cr);
              const Lr = Cr;
              if (" " !== pr.substr(Cr, 1)) {
                for (;
                  " " !== pr.substr(Cr, 1) && 0 !== Cr;) Cr--;
                0 === Cr && (Cr = Lr), kr = pr.substr(0, Cr)
              }
              kr = this.justify ? this.justifyLine(rr, kr, Br, "\u200a", Kr) : kr, pr = pr.substr(Cr), tr = rr.measureText(pr).width, yr.push(kr)
            }
            tr > 0 && yr.push(pr)
          }
        }));
        const ar = this.lineHeight ? this.lineHeight : this.getTextHeight(rr, Lr),
          er = ar * (yr.length - 1),
          Zr = er / 2;
        let vr = sr;
        "top" === this.vAlign ? Nr = sr + br : "bottom" === this.vAlign ? (Nr = Sr - er, vr = Sr) : (vr = sr + Cr / 2, Nr -= Zr), yr.forEach((Lr => {
          Lr = Lr.trim(), rr.fillText(Lr, Rr, Nr), Nr += ar
        })), this.debug && (rr.lineWidth = 3, rr.strokeStyle = "#00909e", rr.strokeRect(tr, sr, Kr, Cr), rr.lineWidth = 2, rr.strokeStyle = "#f6d743", rr.beginPath(), rr.moveTo(Rr, sr), rr.lineTo(Rr, Sr), rr.stroke(), rr.strokeStyle = "#ff6363", rr.beginPath(), rr.moveTo(tr, vr), rr.lineTo(kr, vr), rr.stroke());
        return {
          height: er + ar
        }
      },
      getTextHeight: function(rr, Lr) {
        const tr = rr.textBaseline;
        rr.textBaseline = "bottom";
        const {
          actualBoundingBoxAscent: pr
        } = rr.measureText(Lr);
        return rr.textBaseline = tr, pr
      },
      justifyLine: function(rr, Lr, tr, pr, sr) {
        const Kr = Lr.trim(),
          Cr = rr.measureText(Kr).width,
          br = Kr.split(/\s+/).length - 1,
          kr = Math.floor((sr - Cr) / tr);
        if (br <= 0 || kr <= 0) return Kr;
        const Sr = Math.floor(kr / br);
        let Rr = kr - br * Sr,
          Nr = [];
        for (let yr = 0; yr < Sr; yr++) Nr.push(pr);
        Nr = Nr.join("");
        return Kr.replace(/\s+/g, (rr => {
          const Lr = Rr > 0 ? Nr + pr : Nr;
          return Rr--, rr + Lr
        }))
      }
    }
  },
  5979: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => ar,
      f: () => Br,
      h: () => yr,
      j: () => Rr,
      k: () => Nr
    });
    var pr = tr(3190),
      sr = tr(388);
    const Kr = 1024,
      Cr = 1536,
      br = 2 * pr.l + 1,
      kr = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      Sr = 1.5;

    function Rr(rr, Lr, tr) {
      if ("string" !== typeof rr) return Lr;
      try {
        const tr = JSON.parse(rr);
        return tr && "object" === typeof tr ? tr : Lr
      } catch (pr) {
        return void 0 !== tr && console.error(`Couldn't parse ${tr}`, pr), Lr
      }
    }

    function Nr(rr) {
      return Rr(rr, null, "a leaderboard's rows")
    }

    function yr(rr, Lr) {
      var tr, pr;
      return null !== Lr && void 0 !== Lr ? Lr : {
        status: null !== (tr = rr.status) && void 0 !== tr ? tr : "loading",
        entries: null !== (pr = rr.entries) && void 0 !== pr ? pr : []
      }
    }

    function qr(rr, Lr) {
      return "number" === typeof rr && Number.isFinite(rr) && rr > 0 ? rr : Lr
    }

    function Br(rr, Lr) {
      const tr = qr(rr.size, 1);
      let pr = qr(rr.width, qr(2.5 * tr, 2.5)),
        sr = qr(rr.height, qr(3.75 * tr, 3.75));
      Number.isFinite(Kr * sr / pr) && Number.isFinite(Cr * pr / sr) || (pr = 2.5, sr = 3.75);
      const br = sr / pr,
        kr = Math.max(1, Math.min(Kr, Lr / br));
      return {
        width: pr,
        height: sr,
        layoutWidth: Math.max(Kr, Cr / br),
        layoutHeight: Math.max(Cr, Kr * br),
        pixelWidth: Math.round(kr),
        pixelHeight: Math.round(Math.max(1, Math.min(Lr, kr * br)))
      }
    }

    function ar(rr, Lr, tr, Cr, Rr, Nr) {
      rr.setTransform(1, 0, 0, 1, 0, 0), rr.fillStyle = sr.P.defaultNameTagBackground, rr.fillRect(0, 0, Lr, tr), rr.scale(Lr / Cr.layoutWidth, tr / Cr.layoutHeight), rr.translate((Cr.layoutWidth - Kr) / 2, 0),
        function(rr, Lr, tr, Kr) {
          var Cr, Rr, Nr, yr;
          const {
            top: qr,
            around: Br,
            showPlayerText: ar,
            localPlayerDbId: vr
          } = tr, {
            whiteUiText: wr,
            grayUiText: xr,
            yellowUiText: jr
          } = sr.P;
          rr.textBaseline = "middle";
          const gr = function(Lr, tr, pr, sr, Kr, Cr) {
              let br = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              rr.font = `bold ${sr}px 'Jetbrains Mono', monospace`, rr.fillStyle = Kr, rr.textAlign = br;
              let kr = Lr.replace(/[\r\n\t]/g, " ");
              if (rr.measureText(kr).width > Cr) {
                for (; kr.length > 0 && rr.measureText(`${kr}\u2026`).width > Cr;) kr = kr.slice(0, -1);
                kr += "\u2026"
              }
              rr.fillText(kr, tr, pr)
            },
            cr = Lr => {
              rr.fillStyle = wr, rr.globalAlpha = .15, rr.fillRect(24, Lr, 976, 2), rr.globalAlpha = 1
            },
            lr = null === vr ? null : (0, sr.Jc)(vr),
            fr = rr => null !== lr && rr.playerHash === lr,
            ur = er(qr.entries, pr.p),
            Hr = "ready" === qr.status && ur.length > 0,
            Er = null === Br ? [] : er(Br.entries, br),
            Yr = ur.some(fr),
            Fr = null === Br ? null : function(rr) {
              const Lr = rr;
              if (!Lr || !Number.isFinite(Lr.rank) || !Number.isFinite(Lr.tied) || !Number.isFinite(Lr.total)) return null;
              return Lr
            }(Br.standing),
            ir = Er.find(fr),
            nr = ur.find(fr),
            Dr = null === Fr || void 0 === ir ? null : {
              value: ir.value,
              rank: Fr.rank
            },
            Tr = Zr(ur, void 0 === nr || nr.value === (null === Dr || void 0 === Dr ? void 0 : Dr.value) ? Dr : null),
            Jr = Zr(Er, Dr),
            Wr = (rr, Lr) => {
              const tr = rr.findIndex(fr);
              return tr >= 0 ? Lr[tr] : null
            },
            Pr = null !== (Cr = null !== (Rr = null === Fr || void 0 === Fr ? void 0 : Fr.rank) && void 0 !== Rr ? Rr : Wr(Er, Jr)) && void 0 !== Cr ? Cr : Wr(ur, Tr);
          rr.font = "bold 34px 'Jetbrains Mono', monospace";
          const or = [...Hr ? Tr : [], ...Yr ? [] : Jr],
            Or = Math.min(280, Math.max(0, ...or.map((Lr => rr.measureText(kr.format(Lr)).width)))),
            Ar = Or <= 80,
            dr = Ar ? 80 : 32 + Or,
            Ir = Ar ? 148 : dr + 28,
            Xr = 660 - Ir;
          gr(`TOP ${pr.p}  /  ALL TIME`, 24, 52, 28, xr, 976), gr(ar ? String(null !== (Nr = Lr.title) && void 0 !== Nr ? Nr : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, wr, 976), gr("RANK", 32, 174, 28, xr, Ir - 40), gr("PLAYER", Ir, 174, 28, xr, Xr), gr(ar ? String(null !== (yr = Lr.scoreLabel) && void 0 !== yr ? yr : "Score").slice(0, 24) : "Score", 992, 174, 28, xr, 304, "right"), cr(202);
          const Mr = (Kr - 232) / (pr.p + Sr + br),
            hr = 208 + pr.p * Mr,
            mr = hr + Sr * Mr,
            Gr = (Lr, tr, pr, sr) => {
              const Kr = fr(Lr);
              rr.fillStyle = Kr ? jr : wr, rr.globalAlpha = Kr ? .15 : sr ? .035 : 0, rr.fillRect(24, pr - Mr / 2 + 1, 976, Mr - 2), rr.globalAlpha = 1;
              const Cr = Kr ? jr : wr;
              gr(kr.format(tr), dr, pr, 34, Cr, Ar ? 80 : Or, Ar ? "center" : "right"), gr(ar ? String(Lr.name).slice(0, 64) : "Player", Ir, pr, 34, Cr, Xr);
              const br = kr.format(Lr.value);
              gr(rr.measureText(br).width > 304 ? Lr.value.toExponential(6) : br, 992, pr, 34, Cr, 304, "right")
            };
          if (Hr)
            for (const [pr, sr] of ur.entries()) Gr(sr, Tr[pr], 208 + (pr + .5) * Mr, pr % 2 === 0);
          else {
            const rr = "error" === qr.status,
              Lr = rr ? "Couldn't load leaderboard" : "ready" === qr.status ? "No scores yet" : "Loading leaderboard\u2026",
              tr = rr ? "Trying again shortly" : "ready" === qr.status ? "Be the first on the board!" : "Fetching the top players",
              pr = (208 + hr) / 2;
            gr(Lr, 512, pr - 28, 40, rr ? sr.P.redUiText : wr, 960, "center"), gr(tr, 512, pr + 27, 30, xr, 960, "center")
          }
          const Qr = hr + Sr * Mr / 2;
          if (null === Pr) cr(Qr);
          else {
            const Lr = null === Fr ? 0 : Fr.tied - 1,
              tr = `YOUR RANK #${kr.format(Pr)}${null===Fr?"":` of ${kr.format(Fr.total)}`}`;
            rr.font = "bold 36px 'Jetbrains Mono', monospace";
            const pr = Math.max(20, Math.min(36, Math.floor(34560 / rr.measureText(tr).width)));
            gr(tr, 512, Qr - (Lr > 0 ? 15 : 0), pr, jr, 960, "center"), Lr > 0 && gr(`Tied with ${kr.format(Lr)} other${1===Lr?"":"s"}`, 512, Qr + 24, 24, xr, 960, "center")
          }
          if (null === Br) return;
          const Vr = mr + br * Mr / 2;
          if (Yr) gr(`You're in the top ${pr.p}!`, 512, Vr, 40, jr, 960, "center");
          else if (0 === Er.length) gr("You're not on this board yet", 512, Vr, 34, xr, 960, "center");
          else
            for (const [pr, sr] of Er.entries()) Gr(sr, Jr[pr], mr + (pr + .5) * Mr, pr % 2 === 0)
        }(rr, Rr, Nr, Cr.layoutHeight)
    }

    function er(rr, Lr) {
      return Array.isArray(rr) ? rr.slice(0, Lr).filter((rr => rr && Number.isFinite(rr.rank) && Number.isFinite(rr.value))) : []
    }

    function Zr(rr, Lr) {
      const tr = [];
      let pr = !1;
      return rr.forEach(((sr, Kr) => {
        if (null !== Lr && sr.value === Lr.value) return void tr.push(Lr.rank);
        const Cr = Kr > 0 && sr.value === rr[Kr - 1].value;
        Cr || (pr = 0 === Kr && 1 !== sr.rank), tr.push(Cr && !pr ? tr[Kr - 1] : sr.rank)
      })), tr
    }
  },
  38147: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr,
      f: () => Kr
    });
    const pr = 32;

    function sr(rr) {
      return Array.from(rr).length
    }

    function Kr(rr) {
      const Lr = [""];
      let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        sr = "";
      const Kr = () => {
        Lr.push(""), tr = 0, sr = ""
      };
      for (const Cr of rr.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(Cr)) Kr();
        else if (/^\s+$/.test(Cr)) sr += Cr;
      else if (Cr.length > 0) {
        const rr = Array.from(Cr);
        tr > 0 && tr + sr.length + rr.length > pr && Kr(), Lr[Lr.length - 1] += sr, tr += sr.length, sr = "";
        for (const sr of rr) tr >= pr && Kr(), Lr[Lr.length - 1] += sr, tr++
      }
      return Lr[Lr.length - 1] += sr, Lr
    }
  },
  38162: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => gr,
      h: () => Hr,
      i: () => Er,
      l: () => Yr
    });
    var pr = tr(38170),
      sr = tr(8210),
      Kr = tr(8298),
      Cr = tr(38176),
      br = tr(38185),
      kr = tr(38191),
      Sr = tr(8599),
      Rr = tr(8721),
      Nr = tr(38200),
      yr = tr(8928),
      qr = tr(8069),
      Br = tr(9181),
      ar = tr(38203),
      er = tr(38210),
      Zr = tr(9208),
      vr = tr(38213),
      wr = tr(38217),
      xr = tr(388);
    const jr = {
        redTeam: Kr.d,
        blueTeam: er.e,
        greenTeam: wr.f,
        yellowTeam: Zr.i,
        cyanTeam: kr.d,
        whiteTeam: qr.faPlus,
        pinkTeam: Rr.e,
        grayTeam: Nr.g,
        blackTeam: ar.e,
        orangeTeam: vr.i,
        lilacTeam: Cr.c,
        purpleTeam: yr.g,
        magentaTeam: br.f,
        brownTeam: pr.d,
        limeTeam: sr.faBolt,
        lightGrayTeam: Sr.e,
        lightBlueTeam: Br.f
      },
      gr = Object.fromEntries(Object.values(jr).map((rr => [cr(rr), rr])));

    function cr(rr) {
      return `team-${rr.iconName}`
    }
    const lr = new Map;
    for (const [Fr, ir] of Object.entries(jr)) {
      const rr = cr(ir),
        Lr = xr.P[Fr];
      Lr && lr.set(Lr.toLowerCase(), {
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
    let fr = !1;
    const ur = new Set;

    function Hr(rr) {
      if (rr !== fr) {
        fr = rr;
        for (const rr of ur) rr()
      }
    }

    function Er(rr) {
      var Lr;
      return "string" === typeof rr && fr && null !== (Lr = lr.get(rr.toLowerCase())) && void 0 !== Lr ? Lr : null
    }

    function Yr(rr) {
      return ur.add(rr), () => {
        ur.delete(rr)
      }
    }
  },
  38154: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr,
      f: () => Cr
    });
    var pr = tr(9279);

    function sr(rr) {
      const [Lr, tr, , , pr] = rr.icon;
      return {
        width: Lr,
        height: tr,
        path: "string" === typeof pr ? pr : pr.join(" ")
      }
    }
    const Kr = new Map([
      ["trophy", sr(pr.d)]
    ]);

    function Cr(rr) {
      var Lr;
      return null !== (Lr = Kr.get(rr)) && void 0 !== Lr ? Lr : null
    }
  },
  38227: (rr, Lr, tr) => {
    tr.d(Lr, {
      C: () => ar,
      D: () => er,
      E: () => Zr,
      G: () => wr,
      d: () => sr,
      g: () => qr,
      i: () => Cr,
      m: () => Br,
      o: () => vr,
      q: () => yr,
      t: () => xr,
      u: () => Kr,
      v: () => Rr,
      z: () => Nr
    });
    var pr = tr(2203);
    const sr = [{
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

    function Kr(rr) {
      return (0, pr.u)(rr.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Cr(rr, Lr) {
      const {
        numLines: tr,
        charsPerLine: pr
      } = sr[Lr];
      return jr(rr, tr, pr, !1)
    }
    const br = 7 / 8,
      kr = .25,
      Sr = 8;

    function Rr(rr, Lr) {
      return {
        width: Math.min(rr, Sr) - 2 * kr,
        height: Math.min(Lr, Sr) - 2 * kr
      }
    }

    function Nr(rr, Lr, tr) {
      const pr = Rr(rr, Lr),
        {
          numLines: Kr,
          charsPerLine: Cr
        } = sr[tr];
      return {
        numLines: Math.max(1, Math.floor(Kr / br * pr.height)),
        charsPerLine: Math.max(1, Math.floor(Cr * pr.width))
      }
    }

    function yr(rr, Lr, tr, pr) {
      const {
        numLines: sr,
        charsPerLine: Kr
      } = Nr(tr, pr, Lr);
      return jr(rr, sr, Kr, !1)
    }
    const qr = 32e3;

    function Br(rr) {
      return rr.slice(0, qr)
    }
    const ar = 512e3,
      er = 64,
      Zr = ar;

    function vr(rr, Lr) {
      const tr = Math.max(0, Zr - Lr),
        pr = Math.min(ar, tr);
      return rr.slice(0, pr)
    }
    const wr = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      dC: {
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

    function xr(rr, Lr) {
      const {
        numLines: tr,
        charsPerLine: pr
      } = wr[Lr];
      return jr(rr, tr, pr, !1)
    }

    function jr(rr, Lr, tr, pr, sr) {
      (sr || pr) && (rr = rr.slice(0, null !== sr && void 0 !== sr ? sr : Lr * tr));
      const Kr = rr.split("\n");
      if (Kr.length > Lr && Kr.splice(Lr, Kr.length - Lr), !pr)
        for (let Cr = 0; Cr < Kr.length; Cr++) {
          const rr = Kr[Cr];
          rr.length > tr && (Kr[Cr] = rr.substring(0, tr), Kr.length < Lr && Kr.splice(Cr + 1, 0, rr.substring(tr)))
        }
      return Kr.join("\n")
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);