export const id = 9;
export const ids = [9];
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
  5968: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      startBoardRasterDebug: () => ar
    });
    var pr = tr(5976);
    const sr = 6e4,
      Kr = 5,
      Cr = [...pr.c.values(), pr.f];
    var br = tr(4217);
    const kr = 1e3,
      Sr = [];
    let Rr = 0,
      Nr = 0,
      yr = 0,
      qr = 0,
      Br = !1;

    function ar() {
      (0, br.u)() && (0, br.B)((() => {
        Zr(), vr()
      })), qr = Date.now(), document.addEventListener("visibilitychange", (() => {
        Br ||= document.hidden
      })), setInterval(er, kr)
    }

    function er() {
      const rr = Date.now(),
        Lr = Math.max(0, rr - qr);
      qr = rr;
      const tr = Br || document.hidden;
      if (Br = document.hidden, null === (0, pr.k)()) return Zr(), void(0, pr.h)();
      Nr += Lr, tr && (yr += Lr), Nr >= sr && Zr()
    }

    function Zr() {
      const rr = (0, pr.r)();
      if (0 === rr.size && (0 === Nr || yr >= Nr)) return Nr = 0, void(yr = 0);
      const Lr = function(rr) {
        let {
          minute: Lr,
          hubMs: tr,
          hiddenMs: pr,
          counts: sr
        } = rr;
        const Kr = [`boards v1 min=${Lr} hubS=${Math.round(tr/1e3)} hidS=${Math.round(pr/1e3)}`];
        for (const br of Cr) {
          const rr = sr.get(br);
          if (void 0 === rr || 0 === rr.rasters) continue;
          const Lr = (rr.pixels / 1e6).toFixed(1);
          Kr.push(`${br}=${rr.rasters}/${rr.first}/${rr.same}/${rr.top}/${rr.around}/${rr.opts}/${Lr}/${Math.round(rr.ms)}`)
        }
        return 1 === Kr.length && Kr.push("none"), Kr.join(" ")
      }({
        minute: Rr,
        hubMs: Nr,
        hiddenMs: yr,
        counts: rr
      });
      Rr++, Nr = 0, yr = 0, (0, br.u)() ? (Sr.push(Lr), Sr.length >= Kr && vr()) : (0, br.o)("boards", Lr)
    }

    function vr() {
      for (const rr of Sr.splice(0))(0, br.o)("boards", rr)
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
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);