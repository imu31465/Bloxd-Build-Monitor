export const id = 9;
export const ids = [9];
export const modules = {
  6877: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => dr,
      f: () => Rr,
      g: () => Sr,
      j: () => Zr,
      k: () => Er,
      n: () => Br
    });
    var mr = or(1587),
      xr = or(6886);
    const Vr = "skyblock_hub";

    function Zr() {
      var rr;
      const Wr = (0, mr.c)();
      return Wr.gameNameWithVariation !== Vr || null === Wr.websocketUrl ? null : `${Wr.websocketUrl} ${null!==(rr=Wr.lobbyName)&&void 0!==rr?rr:""}`
    }
    const dr = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      Rr = "other",
      gr = new Map;
    let Xr = null,
      nr = new Map;

    function Sr() {
      gr.clear(), Xr = null
    }

    function Er(rr, Wr, or, mr) {
      var Vr, Sr;
      const Er = Zr();
      if (null === Er) return;
      Er !== Xr && (gr.clear(), Xr = Er);
      const Br = (0, xr.k)(rr, {}),
        Nr = "string" === typeof Br.opts ? Br.opts : null,
        Ur = "string" === typeof Br.top ? Br.top : null,
        zr = JSON.stringify(null !== (Vr = Br.around) && void 0 !== Vr ? Vr : null),
        Dr = function(rr) {
          var Wr;
          const or = null === (Wr = (0, xr.k)(rr, null)) || void 0 === Wr ? void 0 : Wr.leaderboard;
          return "string" === typeof or ? or : ""
        }(Nr),
        pr = null !== (Sr = dr.get(Dr)) && void 0 !== Sr ? Sr : Rr;
      let Kr = nr.get(pr);
      void 0 === Kr && (Kr = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, nr.set(pr, Kr)), Kr.rasters++, Kr.pixels += Wr * or, Kr.ms += mr;
      const Lr = gr.get(Dr);
      void 0 === Lr ? Kr.first++ : Lr.text === rr ? Kr.same++ : Lr.top !== Ur ? Kr.top++ : Lr.around !== zr ? Kr.around++ : Kr.opts++, gr.set(Dr, {
        text: rr,
        top: Ur,
        around: zr
      })
    }

    function Br() {
      const rr = nr;
      return nr = new Map, rr
    }
  },
  6868: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      startBoardRasterDebug: () => Nr
    });
    var mr = or(6877);
    const xr = 6e4,
      Vr = 5,
      Zr = [...mr.d.values(), mr.f];
    var dr = or(2763);
    const Rr = 1e3,
      gr = [];
    let Xr = 0,
      nr = 0,
      Sr = 0,
      Er = 0,
      Br = !1;

    function Nr() {
      (0, dr.s)() && (0, dr.B)((() => {
        zr(), Dr()
      })), Er = Date.now(), document.addEventListener("visibilitychange", (() => {
        Br ||= document.hidden
      })), setInterval(Ur, Rr)
    }

    function Ur() {
      const rr = Date.now(),
        Wr = Math.max(0, rr - Er);
      Er = rr;
      const or = Br || document.hidden;
      if (Br = document.hidden, null === (0, mr.j)()) return zr(), void(0, mr.g)();
      nr += Wr, or && (Sr += Wr), nr >= xr && zr()
    }

    function zr() {
      const rr = (0, mr.n)();
      if (0 === rr.size && (0 === nr || Sr >= nr)) return nr = 0, void(Sr = 0);
      const Wr = function(rr) {
        let {
          minute: Wr,
          hubMs: or,
          hiddenMs: mr,
          counts: xr
        } = rr;
        const Vr = [`boards v1 min=${Wr} hubS=${Math.round(or/1e3)} hidS=${Math.round(mr/1e3)}`];
        for (const dr of Zr) {
          const rr = xr.get(dr);
          if (void 0 === rr || 0 === rr.rasters) continue;
          const Wr = (rr.pixels / 1e6).toFixed(1);
          Vr.push(`${dr}=${rr.rasters}/${rr.first}/${rr.same}/${rr.top}/${rr.around}/${rr.opts}/${Wr}/${Math.round(rr.ms)}`)
        }
        return 1 === Vr.length && Vr.push("none"), Vr.join(" ")
      }({
        minute: Xr,
        hubMs: nr,
        hiddenMs: Sr,
        counts: rr
      });
      Xr++, nr = 0, Sr = 0, (0, dr.s)() ? (gr.push(Wr), gr.length >= Vr && Dr()) : (0, dr.k)("boards", Wr)
    }

    function Dr() {
      for (const rr of gr.splice(0))(0, dr.k)("boards", rr)
    }
  },
  6886: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Nr,
      g: () => Br,
      h: () => Sr,
      k: () => Xr,
      m: () => nr
    });
    var mr = or(3673),
      xr = or(423);
    const Vr = 1024,
      Zr = 1536,
      dr = 2 * mr.k + 1,
      Rr = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      gr = 1.5;

    function Xr(rr, Wr, or) {
      if ("string" !== typeof rr) return Wr;
      try {
        const or = JSON.parse(rr);
        return or && "object" === typeof or ? or : Wr
      } catch (mr) {
        return void 0 !== or && console.error(`Couldn't parse ${or}`, mr), Wr
      }
    }

    function nr(rr) {
      return Xr(rr, null, "a leaderboard's rows")
    }

    function Sr(rr, Wr) {
      var or, mr;
      return null !== Wr && void 0 !== Wr ? Wr : {
        status: null !== (or = rr.status) && void 0 !== or ? or : "loading",
        entries: null !== (mr = rr.entries) && void 0 !== mr ? mr : []
      }
    }

    function Er(rr, Wr) {
      return "number" === typeof rr && Number.isFinite(rr) && rr > 0 ? rr : Wr
    }

    function Br(rr, Wr) {
      const or = Er(rr.size, 1);
      let mr = Er(rr.width, Er(2.5 * or, 2.5)),
        xr = Er(rr.height, Er(3.75 * or, 3.75));
      Number.isFinite(Vr * xr / mr) && Number.isFinite(Zr * mr / xr) || (mr = 2.5, xr = 3.75);
      const dr = xr / mr,
        Rr = Math.max(1, Math.min(Vr, Wr / dr));
      return {
        width: mr,
        height: xr,
        layoutWidth: Math.max(Vr, Zr / dr),
        layoutHeight: Math.max(Zr, Vr * dr),
        pixelWidth: Math.round(Rr),
        pixelHeight: Math.round(Math.max(1, Math.min(Wr, Rr * dr)))
      }
    }

    function Nr(rr, Wr, or, Zr, Xr, nr) {
      rr.setTransform(1, 0, 0, 1, 0, 0), rr.fillStyle = xr.E.defaultNameTagBackground, rr.fillRect(0, 0, Wr, or), rr.scale(Wr / Zr.layoutWidth, or / Zr.layoutHeight), rr.translate((Zr.layoutWidth - Vr) / 2, 0),
        function(rr, Wr, or, Vr) {
          var Zr, Xr, nr, Sr;
          const {
            top: Er,
            around: Br,
            showPlayerText: Nr,
            localPlayerDbId: Dr
          } = or, {
            whiteUiText: pr,
            grayUiText: Kr,
            yellowUiText: Lr
          } = xr.E;
          rr.textBaseline = "middle";
          const lr = function(Wr, or, mr, xr, Vr, Zr) {
              let dr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              rr.font = `bold ${xr}px 'Jetbrains Mono', monospace`, rr.fillStyle = Vr, rr.textAlign = dr;
              let Rr = Wr.replace(/[\r\n\t]/g, " ");
              if (rr.measureText(Rr).width > Zr) {
                for (; Rr.length > 0 && rr.measureText(`${Rr}\u2026`).width > Zr;) Rr = Rr.slice(0, -1);
                Rr += "\u2026"
              }
              rr.fillText(Rr, or, mr)
            },
            Qr = Wr => {
              rr.fillStyle = pr, rr.globalAlpha = .15, rr.fillRect(24, Wr, 976, 2), rr.globalAlpha = 1
            },
            Fr = null === Dr ? null : (0, xr.wc)(Dr),
            ar = rr => null !== Fr && rr.playerHash === Fr,
            Cr = Ur(Er.entries, mr.n),
            Ar = "ready" === Er.status && Cr.length > 0,
            fr = null === Br ? [] : Ur(Br.entries, dr),
            wr = Cr.some(ar),
            Or = null === Br ? null : function(rr) {
              const Wr = rr;
              if (!Wr || !Number.isFinite(Wr.rank) || !Number.isFinite(Wr.tied) || !Number.isFinite(Wr.total)) return null;
              return Wr
            }(Br.standing),
            kr = fr.find(ar),
            hr = Cr.find(ar),
            cr = null === Or || void 0 === kr ? null : {
              value: kr.value,
              rank: Or.rank
            },
            br = zr(Cr, void 0 === hr || hr.value === (null === cr || void 0 === cr ? void 0 : cr.value) ? cr : null),
            Gr = zr(fr, cr),
            tr = (rr, Wr) => {
              const or = rr.findIndex(ar);
              return or >= 0 ? Wr[or] : null
            },
            er = null !== (Zr = null !== (Xr = null === Or || void 0 === Or ? void 0 : Or.rank) && void 0 !== Xr ? Xr : tr(fr, Gr)) && void 0 !== Zr ? Zr : tr(Cr, br);
          rr.font = "bold 34px 'Jetbrains Mono', monospace";
          const Ir = [...Ar ? br : [], ...wr ? [] : Gr],
            vr = Math.min(280, Math.max(0, ...Ir.map((Wr => rr.measureText(Rr.format(Wr)).width)))),
            Mr = vr <= 80,
            Jr = Mr ? 80 : 32 + vr,
            qr = Mr ? 148 : Jr + 28,
            Hr = 660 - qr;
          lr(`TOP ${mr.n}  /  ALL TIME`, 24, 52, 28, Kr, 976), lr(Nr ? String(null !== (nr = Wr.title) && void 0 !== nr ? nr : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, pr, 976), lr("RANK", 32, 174, 28, Kr, qr - 40), lr("PLAYER", qr, 174, 28, Kr, Hr), lr(Nr ? String(null !== (Sr = Wr.scoreLabel) && void 0 !== Sr ? Sr : "Score").slice(0, 24) : "Score", 992, 174, 28, Kr, 304, "right"), Qr(202);
          const ur = (Vr - 232) / (mr.n + gr + dr),
            Tr = 208 + mr.n * ur,
            Yr = Tr + gr * ur,
            sr = (Wr, or, mr, xr) => {
              const Vr = ar(Wr);
              rr.fillStyle = Vr ? Lr : pr, rr.globalAlpha = Vr ? .15 : xr ? .035 : 0, rr.fillRect(24, mr - ur / 2 + 1, 976, ur - 2), rr.globalAlpha = 1;
              const Zr = Vr ? Lr : pr;
              lr(Rr.format(or), Jr, mr, 34, Zr, Mr ? 80 : vr, Mr ? "center" : "right"), lr(Nr ? String(Wr.name).slice(0, 64) : "Player", qr, mr, 34, Zr, Hr);
              const dr = Rr.format(Wr.value);
              lr(rr.measureText(dr).width > 304 ? Wr.value.toExponential(6) : dr, 992, mr, 34, Zr, 304, "right")
            };
          if (Ar)
            for (const [mr, xr] of Cr.entries()) sr(xr, br[mr], 208 + (mr + .5) * ur, mr % 2 === 0);
          else {
            const rr = "error" === Er.status,
              Wr = rr ? "Couldn't load leaderboard" : "ready" === Er.status ? "No scores yet" : "Loading leaderboard\u2026",
              or = rr ? "Trying again shortly" : "ready" === Er.status ? "Be the first on the board!" : "Fetching the top players",
              mr = (208 + Tr) / 2;
            lr(Wr, 512, mr - 28, 40, rr ? xr.E.redUiText : pr, 960, "center"), lr(or, 512, mr + 27, 30, Kr, 960, "center")
          }
          const yr = Tr + gr * ur / 2;
          if (null === er) Qr(yr);
          else {
            const Wr = null === Or ? 0 : Or.tied - 1,
              or = `YOUR RANK #${Rr.format(er)}${null===Or?"":` of ${Rr.format(Or.total)}`}`;
            rr.font = "bold 36px 'Jetbrains Mono', monospace";
            const mr = Math.max(20, Math.min(36, Math.floor(34560 / rr.measureText(or).width)));
            lr(or, 512, yr - (Wr > 0 ? 15 : 0), mr, Lr, 960, "center"), Wr > 0 && lr(`Tied with ${Rr.format(Wr)} other${1===Wr?"":"s"}`, 512, yr + 24, 24, Kr, 960, "center")
          }
          if (null === Br) return;
          const ir = Yr + dr * ur / 2;
          if (wr) lr(`You're in the top ${mr.n}!`, 512, ir, 40, Lr, 960, "center");
          else if (0 === fr.length) lr("You're not on this board yet", 512, ir, 34, Kr, 960, "center");
          else
            for (const [mr, xr] of fr.entries()) sr(xr, Gr[mr], Yr + (mr + .5) * ur, mr % 2 === 0)
        }(rr, Xr, nr, Zr.layoutHeight)
    }

    function Ur(rr, Wr) {
      return Array.isArray(rr) ? rr.slice(0, Wr).filter((rr => rr && Number.isFinite(rr.rank) && Number.isFinite(rr.value))) : []
    }

    function zr(rr, Wr) {
      const or = [];
      let mr = !1;
      return rr.forEach(((xr, Vr) => {
        if (null !== Wr && xr.value === Wr.value) return void or.push(Wr.rank);
        const Zr = Vr > 0 && xr.value === rr[Vr - 1].value;
        Zr || (mr = 0 === Vr && 1 !== xr.rank), or.push(Zr && !mr ? or[Vr - 1] : xr.rank)
      })), or
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);